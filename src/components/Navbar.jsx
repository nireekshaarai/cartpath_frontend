// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useCart } from "../context/CartContext";
// import { useEffect } from "react";

// function Navbar() {
//   const { user, logout } = useAuth();
//   const { cartCount, refreshCartCount } = useCart();
//   const navigate = useNavigate();

//   useEffect(() => {
//     refreshCartCount();
//   }, [user]);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <Link to="/" className="logo">CartPath</Link>
//       <div className="nav-links">
//         {user ? (
//           <>
//             <Link to="/favorites">Favorites</Link>
//             <Link to="/cart">Cart ({cartCount})</Link>
//             <span>Hi, {user.name}</span>
//             <button onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/signup">Sign Up</Link>
//             <Link to="/favorites">Favorites</Link>
// <Link to="/orders">Orders</Link>
// <Link to="/cart">Cart ({cartCount})</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useEffect } from "react";

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount, refreshCartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    refreshCartCount();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">CartPath</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/favorites">Favorites</Link>
            <Link to="/cart">Cart ({cartCount})</Link>
            <span>Hi, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/cart">Cart ({cartCount})</Link>
          </>
        )}

        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;