import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
function getCurrentUserId() {
  try {
    const raw = localStorage.getItem("currentUser");
    if (!raw) return "guest";
    const user = JSON.parse(raw);
    return user?.id || user?.email || user?.username || "guest";
  } catch {
    return "guest";
  }
}

function loadAllCarts() {
  try {
    return JSON.parse(localStorage.getItem("carts")) || {};
  } catch {
    return {};
  }
}

function saveAllCarts(carts) {
  localStorage.setItem("carts", JSON.stringify(carts));
}

export function CartProvider({ children }) {
  const [userId, setUserId] = useState(getCurrentUserId());
  const [cart, setCart] = useState(() => loadAllCarts()[getCurrentUserId()] || []);

  useEffect(() => {
    const id = getCurrentUserId();
    setUserId(id);
    setCart(loadAllCarts()[id] || []);
  }, []);

  useEffect(() => {
    const carts = loadAllCarts();
    carts[userId] = cart;
    saveAllCarts(carts);
  }, [cart, userId]);

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((p) => p.id !== itemId));
  }

  function updateQty(itemId, qty) {
    setCart((prev) =>
      prev.map((p) => (p.id === itemId ? { ...p, qty: Math.max(1, qty) } : p))
    );
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, p) => sum + p.price * (p.qty || 1), 0);

  return (
    <CartContext.Provider
      value={{ cart, userId, addToCart, removeFromCart, updateQty, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart має використовуватись всередині <CartProvider>");
  return ctx;
}