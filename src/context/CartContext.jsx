import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'thunibazaar_cart_v1';
const FREE_SHIPPING_THRESHOLD = 1499;
const SHIPPING_FEE = 99;

const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly in prototype mode
    }
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => {
      const key = item.cartItemId || `${item.productId}-${item.size}-${item.colourName}-${item.isCustom ? Date.now() : 'std'}`;
      if (!item.isCustom) {
        const existingIndex = prev.findIndex(
          (entry) =>
            !entry.isCustom &&
            entry.productId === item.productId &&
            entry.size === item.size &&
            entry.colourName === item.colourName
        );
        if (existingIndex !== -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + (item.quantity || 1),
          };
          return updated;
        }
      }
      return [
        ...prev,
        {
          ...item,
          cartItemId: key,
          quantity: item.quantity || 1,
        },
      ];
    });
  };

  const removeItem = (cartItemId) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: Math.min(99, nextQuantity) } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    return { totalCount, subtotal, shipping, total, remainingForFreeShipping };
  }, [items]);

  const value = {
    items,
    summary,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
