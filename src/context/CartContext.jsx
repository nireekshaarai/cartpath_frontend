import { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const API = import.meta.env.VITE_API_URL;
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);
  const { user } = useAuth();

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${user?.token}` },
  });

  const refreshCartCount = useCallback(async () => {
    if (!user) return setCartCount(0);
    try {
      const res = await axios.get(`${API}/cart`, authHeaders());
      const total = res.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    } catch {
      setCartCount(0);
    }
  }, [user]);

  return (
    <CartContext.Provider value={{ cartCount, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}