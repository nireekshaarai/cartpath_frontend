// // import { useState, useEffect } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../context/AuthContext";
// // import { useCart } from "../context/CartContext";

// // const API = import.meta.env.VITE_API_URL;

// // function Cart() {
// //   const { user } = useAuth();
// //   const { refreshCartCount } = useCart();
// //   const navigate = useNavigate();
// //   const [items, setItems] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [orderResult, setOrderResult] = useState(null);

// //   const authHeaders = () => ({
// //     headers: { Authorization: `Bearer ${user?.token}` },
// //   });

// //   const loadCart = async () => {
// //     setLoading(true);
// //     const res = await axios.get(`${API}/cart`, authHeaders());
// //     setItems(res.data);
// //     setLoading(false);
// //   };

// //   useEffect(() => {
// //     if (!user) return navigate("/login");
// //     loadCart();
// //   }, [user]);

// //   const handleRemove = async (productName) => {
// //     await axios.post(`${API}/cart/remove`, { productName }, authHeaders());
// //     await loadCart();
// //     await refreshCartCount();
// //   };

// //   const handleCheckout = async () => {
// //     const res = await axios.post(`${API}/cart/checkout`, {}, authHeaders());
// //     setOrderResult(res.data);
// //     await refreshCartCount();
// //   };

// //   const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

// //   if (loading) return <div className="page-padding">Loading cart...</div>;

// //   return (
// //     <div className="page-padding">
// //       <h2>Your Cart</h2>

// //       {items.length === 0 ? (
// //         <p>Your cart is empty.</p>
// //       ) : (
// //         <>
// //           <div className="cart-list">
// //             {items.map((item) => (
// //               <div className="cart-row" key={item.name}>
// //                 <span>{item.name}</span>
// //                 <span>Qty: {item.quantity}</span>
// //                 <span>₹{item.price * item.quantity}</span>
// //                 <button onClick={() => handleRemove(item.name)}>Remove</button>
// //               </div>
// //             ))}
// //           </div>
// //           <h3>Total: ₹{total}</h3>
// //           <button className="checkout-btn" onClick={handleCheckout}>
// //             Checkout
// //           </button>
// //         </>
// //       )}

// //       {orderResult && (
// //         <div className="modal-overlay">
// //           <div className="modal">
// //             <h2>🎉 Order Placed!</h2>
// //             <p>Order ID: {orderResult.orderId}</p>
// //             <p>Total: ₹{orderResult.total}</p>
// //             <button
// //               onClick={() => {
// //                 setOrderResult(null);
// //                 loadCart();
// //               }}
// //             >
// //               Continue Shopping
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Cart;


// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useCart } from "../context/CartContext";

// const API = import.meta.env.VITE_API_URL;

// function Cart() {
//   const { user } = useAuth();
//   const { refreshCartCount } = useCart();
//   const navigate = useNavigate();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [orderResult, setOrderResult] = useState(null);

//   const authHeaders = () => ({
//     headers: { Authorization: `Bearer ${user?.token}` },
//   });

//   const loadCart = async () => {
//     setLoading(true);
//     const res = await axios.get(`${API}/cart`, authHeaders());
//     setItems(res.data);
//     setLoading(false);
//   };

//   useEffect(() => {
//     if (!user) return navigate("/login");
//     loadCart();
//   }, [user]);

//   const handleRemove = async (productName) => {
//     await axios.post(`${API}/cart/remove`, { productName }, authHeaders());
//     await loadCart();
//     await refreshCartCount();
//   };

//   const handleUpdateQuantity = async (productName, newQuantity) => {
//     if (newQuantity < 1) {
//       return handleRemove(productName);
//     }
//     await axios.post(
//       `${API}/cart/update`,
//       { productName, quantity: newQuantity },
//       authHeaders()
//     );
//     await loadCart();
//     await refreshCartCount();
//   };

//   const handleCheckout = async () => {
//     const res = await axios.post(`${API}/cart/checkout`, {}, authHeaders());
//     setOrderResult(res.data);
//     await refreshCartCount();
//   };

//   const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

//   if (loading) return <div className="page-padding">Loading cart...</div>;

//   return (
//     <div className="page-padding">
//       <h2>Your Cart</h2>

//       {items.length === 0 ? (
//         <p>Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="cart-list">
//             {items.map((item) => (
//               <div className="cart-row" key={item.name}>
//                 <span>{item.name}</span>

//                 <div className="qty-controls">
//                   <button
//                     className="qty-btn"
//                     onClick={() =>
//                       handleUpdateQuantity(item.name, item.quantity - 1)
//                     }
//                   >
//                     −
//                   </button>
//                   <span className="qty-value">{item.quantity}</span>
//                   <button
//                     className="qty-btn"
//                     onClick={() =>
//                       handleUpdateQuantity(item.name, item.quantity + 1)
//                     }
//                   >
//                     +
//                   </button>
//                 </div>

//                 <span>₹{item.price * item.quantity}</span>
//                 <button onClick={() => handleRemove(item.name)}>Remove</button>
//               </div>
//             ))}
//           </div>
//           <h3>Total: ₹{total}</h3>
//           <button className="checkout-btn" onClick={handleCheckout}>
//             Checkout
//           </button>
//         </>
//       )}

//       {orderResult && (
//         <div className="modal-overlay">
//           <div className="modal">
//             <h2>🎉 Order Placed!</h2>
//             <p>Order ID: {orderResult.orderId}</p>
//             <p>Total: ₹{orderResult.total}</p>
//             <button
//               onClick={() => {
//                 setOrderResult(null);
//                 loadCart();
//               }}
//             >
//               Continue Shopping
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cart;
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const API = import.meta.env.VITE_API_URL;

function Cart() {
  const { user } = useAuth();
  const { refreshCartCount } = useCart();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderResult, setOrderResult] = useState(null);

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${user?.token}` },
  });

  const loadCart = async () => {
    setLoading(true);
    const res = await axios.get(`${API}/cart`, authHeaders());
    setItems(res.data);
    setLoading(false);
  };

  useEffect(() => {
    if (!user) return navigate("/login");
    loadCart();
  }, [user]);

  const handleRemove = async (productName) => {
    await axios.post(`${API}/cart/remove`, { productName }, authHeaders());
    await loadCart();
    await refreshCartCount();
  };

  const handleUpdateQuantity = async (productName, newQuantity) => {
    if (newQuantity < 1) {
      return handleRemove(productName);
    }

    // Optimistic update: change the UI instantly, no loading flicker.
    const previousItems = items;
    setItems((prev) =>
      prev.map((item) =>
        item.name === productName
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    try {
      await axios.post(
        `${API}/cart/update`,
        { productName, quantity: newQuantity },
        authHeaders()
      );
      refreshCartCount(); // fire-and-forget, no need to await/block UI
    } catch (err) {
      console.error("Failed to update quantity:", err);
      setItems(previousItems); // revert on failure
    }
  };

  const handleCheckout = async () => {
    const res = await axios.post(`${API}/cart/checkout`, {}, authHeaders());
    setOrderResult(res.data);
    await refreshCartCount();
  };

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (loading) return <div className="page-padding">Loading cart...</div>;

  return (
    <div className="page-padding">
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <div className="cart-row" key={item.name}>
                <span>{item.name}</span>

                <div className="qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() =>
                      handleUpdateQuantity(item.name, item.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() =>
                      handleUpdateQuantity(item.name, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <span>₹{item.price * item.quantity}</span>
                <button onClick={() => handleRemove(item.name)}>Remove</button>
              </div>
            ))}
          </div>
          <h3>Total: ₹{total}</h3>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </>
      )}

      {orderResult && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>🎉 Order Placed!</h2>
            <p>Order ID: {orderResult.orderId}</p>
            <p>Total: ₹{orderResult.total}</p>
            <button
              onClick={() => {
                setOrderResult(null);
                loadCart();
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;