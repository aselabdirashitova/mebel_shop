import { useState } from "react";
import type { Product } from "../types";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../utils/format";
import { Viewer3D } from "./Viewer3D";

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAdded: (name: string) => void;
}

export function ProductPage({ product, onBack, onAdded }: ProductPageProps) {
  const [colorIndex, setColorIndex] = useState(0);
  const { add } = useCart();
  const color = product.colors[colorIndex];

  const handleAdd = () => {
    add({
      productId: product.id,
      name: product.name,
      price: product.price,
      colorName: color.name,
    });
    onAdded(product.name);
  };

  return (
    <>
      <button className="back" onClick={onBack}>← Ко всем вещам</button>
      <div className="product">
        <div>
          <Viewer3D kind={product.kind} color={color.hex} label={product.name} />
          <p className="hint">Перетащите, чтобы повернуть. Колёсико — приблизить.</p>
        </div>

        <div className="info">
          <h1>{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p className="desc">{product.desc}</p>
          <p className="spec">Размер: {product.size}</p>

          <div className="label">
            Цвет: <b>{color.name}</b>
          </div>
          <div className="swatches">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                className="swatch"
                aria-label={c.name}
                aria-pressed={i === colorIndex}
                onClick={() => setColorIndex(i)}
              >
                <i style={{ background: c.hex }} />
              </button>
            ))}
          </div>

          <button className="add" onClick={handleAdd}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </>
  );
}
