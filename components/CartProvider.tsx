"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProduct } from "@/lib/products";

export type CartItem = {
  handle: string;
  variant: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (handle: string, variant: string, quantity?: number) => void;
  updateQuantity: (handle: string, variant: string, quantity: number) => void;
  removeItem: (handle: string, variant: string) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "maison-nord-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch {
      setItems([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => {
      const product = getProduct(item.handle);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    return {
      items,
      count,
      subtotal,
      addItem(handle, variant, quantity = 1) {
        setItems((current) => {
          const existing = current.find(
            (item) => item.handle === handle && item.variant === variant,
          );
          if (!existing) return [...current, { handle, variant, quantity }];
          return current.map((item) =>
            item === existing
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        });
      },
      updateQuantity(handle, variant, quantity) {
        setItems((current) =>
          quantity <= 0
            ? current.filter(
                (item) => !(item.handle === handle && item.variant === variant),
              )
            : current.map((item) =>
                item.handle === handle && item.variant === variant
                  ? { ...item, quantity }
                  : item,
              ),
        );
      },
      removeItem(handle, variant) {
        setItems((current) =>
          current.filter(
            (item) => !(item.handle === handle && item.variant === variant),
          ),
        );
      },
      clearCart() {
        setItems([]);
      },
      isDrawerOpen,
      openDrawer,
      closeDrawer,
    };
  }, [items, isDrawerOpen, openDrawer, closeDrawer]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
