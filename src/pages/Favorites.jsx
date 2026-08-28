import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL;

function Favorites() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${user?.token}` },
  });

  const load = async () => {
    setLoading(true);
    const res = await axios.get(`${API}/favorites`, authHeaders());
    setItems(res.data);
    setLoading(false);
  };

  useEffect(() => {
    if (!user) return navigate("/login");
    load();
  }, [user]);

  const handleRemove = async (productName) => {
    await axios.post(`${API}/favorites/remove`, { productName }, authHeaders());
    await load();
  };

  if (loading) return <div className="page-padding">Loading favorites...</div>;

  return (
    <div className="page-padding">
      <h2>Your Favorites</h2>
      {items.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-row" key={item.name}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
              <button onClick={() => handleRemove(item.name)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;