import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { CartItem } from "../types";

type Action =
  | { type: "add"; item: Omit<CartItem, "uid"> }
  | { type: "remove"; uid: number }
  | { type: "clear" };

interface CartState {
  items: CartItem[];
  nextUid: number;
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "add":
      return {
        items: [...state.items, { ...action.item, uid: state.nextUid }],
        nextUid: state.nextUid + 1,
      };
    case "remove":
      return { ...state, items: state.items.filter((i) => i.uid !== action.uid) };
    case "clear":
      return { ...state, items: [] };
  }
}

interface CartContextValue {
  items: CartItem[];
  total: number;
  add: (item: Omit<CartItem, "uid">) => void;
  remove: (uid: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], nextUid: 1 });

  const value: CartContextValue = {
    items: state.items,
    total: state.items.reduce((sum, i) => sum + i.price, 0),
    add: (item) => dispatch({ type: "add", item }),
    remove: (uid) => dispatch({ type: "remove", uid }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
