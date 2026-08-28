import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

function ProductCard({
  product,
  onSelect,
  isFavorited,
  onFavoriteChange,
}) {
  const { user } = useAuth();
  const { refreshCartCount } = useCart();
  const navigate = useNavigate();

  const [adding, setAdding] = useState(false);

  const authHeaders = () => ({
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  });

  const handleAddToCart = async (e) => {
    e.stopPropagation();

    if (!user) {
      return navigate("/login");
    }

    setAdding(true);

    try {
      await axios.post(
        `${API}/cart/add`,
        {
          productName: product.name,
          quantity: 1,
        },
        authHeaders()
      );

      await refreshCartCount();
    } finally {
      setAdding(false);
    }
  };

  const handleToggleFavorite = async (e) => {
    e.stopPropagation();

    if (!user) {
      return navigate("/login");
    }

    if (isFavorited) {
      await axios.post(
        `${API}/favorites/remove`,
        {
          productName: product.name,
        },
        authHeaders()
      );
    } else {
      await axios.post(
        `${API}/favorites/add`,
        {
          productName: product.name,
        },
        authHeaders()
      );
    }

    onFavoriteChange();
  };

  return (
    <div
      className="product-card"
      onClick={() => onSelect(product.name)}
    >
      <button
        className={`fav-btn ${isFavorited ? "active" : ""}`}
        onClick={handleToggleFavorite}
        title="Add to favorites"
      >
        {isFavorited ? "♥" : "♡"}
      </button>

      <div className="product-name">
        {product.name}
      </div>

      {product.category && (
        <div className="product-category">
          {product.category}
        </div>
      )}

      {product.price && (
        <div className="product-price">
          ₹{product.price}
        </div>
      )}

      <button
        className="add-cart-btn"
        onClick={handleAddToCart}
        disabled={adding}
      >
        {adding ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;