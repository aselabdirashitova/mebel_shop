import { useCart } from "../cart/CartContext";
import { formatPrice } from "../utils/format";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, total, remove } = useCart();

  return (
    <div className={`overlay ${open ? "open" : ""}`} onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-label="Корзина"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h2>Корзина</h2>
          <button className="close" onClick={onClose} aria-label="Закрыть">
            Закрыть
          </button>
        </div>

        {items.length === 0 ? (
          <p className="empty">Пока пусто. Выберите вещь и нажмите «Добавить в корзину».</p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((i) => (
                <li key={i.uid}>
                  <div>
                    {i.name}
                    <small>
                      {i.colorName} · {formatPrice(i.price)}
                    </small>
                  </div>
                  <button className="remove" onClick={() => remove(i.uid)}>
                    Убрать
                  </button>
                </li>
              ))}
            </ul>
            <div className="total">
              <span>Итого</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button className="checkout" onClick={onCheckout}>
              Оформить заказ
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
