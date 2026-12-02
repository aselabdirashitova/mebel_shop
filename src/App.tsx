import { useEffect, useState } from "react";
import { useCart } from "./cart/CartContext";
import { findProduct } from "./data/products";
import type { Product } from "./types";
import { Catalog } from "./components/Catalog";
import { ProductPage } from "./components/ProductPage";
import { CartDrawer } from "./components/CartDrawer";

export default function App() {
  const [current, setCurrent] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { items, clear } = useCart();

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const handleCheckout = () => {
    clear();
    setCartOpen(false);
    setToast("Спасибо! Это демо, заказ никуда не отправлен");
  };

  // Keeps the product reference valid if the list ever changes
  const openProduct = (p: Product) => setCurrent(findProduct(p.id) ?? p);

  return (
    <>
      <header>
        <button className="brand" onClick={() => setCurrent(null)}>
          Тихий дом
        </button>
        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          Корзина · {items.length}
        </button>
      </header>

      <main>
        {current ? (
          <ProductPage
            key={current.id}
            product={current}
            onBack={() => setCurrent(null)}
            onAdded={() => setToast("Добавлено в корзину")}
          />
        ) : (
          <Catalog onOpen={openProduct} />
        )}
      </main>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}
