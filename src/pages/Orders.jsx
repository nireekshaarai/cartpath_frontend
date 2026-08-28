import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL;

function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${user?.token}` },
  });

  useEffect(() => {
    if (!user) return navigate("/login");
    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    setLoading(true);
    const res = await axios.get(`${API}/orders`, authHeaders());
    setOrders(res.data);
    setLoading(false);
  };

  if (loading) return <div className="page-padding">Loading orders...</div>;

  return (
    <div className="page-padding">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span className="order-id">Order #{order.id.slice(-6)}</span>
                <span className="order-date">
                  {order.date ? new Date(order.date).toLocaleDateString() : ""}
                </span>
              </div>
              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div className="order-item-row" key={idx}>
                    <span>{item.name}</span>
                    <span>Qty: {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">Total: ₹{order.total}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;