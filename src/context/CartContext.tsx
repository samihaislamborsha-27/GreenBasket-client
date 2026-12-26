"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface CartProduct {
  _id: string;
  name: string;
  price: number;
  discount: number;
  unit: string;
  stock: number;
  images: string[];
  quantity: number;
}

interface CartContextType {
  items: CartProduct[];
  cartCount: number;
  subtotal: number;
  discountTotal: number;
  total: number;
  addToCart: (product: Omit<CartProduct, "quantity">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartProduct[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("greenbasket-cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {
      localStorage.removeItem("greenbasket-cart");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem("greenbasket-cart", JSON.stringify(items));
    }
  }, [items, ready]);

  const addToCart = (product: Omit<CartProduct, "quantity">) => {
    setItems((current) => {
      const existing = current.find((item) => item._id === product._id);

      if (existing) {
        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity: Math.min(
                Math.max(1, quantity),
                item.stock
              ),
            }
          : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setItems((current) => current.filter((item) => item._id !== id));
  };

  const clearCart = () => setItems([]);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discountTotal = items.reduce(
    (sum, item) =>
      sum + item.price * (item.discount / 100) * item.quantity,
    0
  );

  const total = subtotal - discountTotal;

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        subtotal,
        discountTotal,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

