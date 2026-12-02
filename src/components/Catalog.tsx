import { PRODUCTS } from "../data/products";
import type { Product } from "../types";
import { formatPrice } from "../utils/format";
import { Viewer3D } from "./Viewer3D";

interface CatalogProps {
  onOpen: (product: Product) => void;
}

export function Catalog({ onOpen }: CatalogProps) {
  return (
    <>
      <section className="hero">
        <h1>Мебель для тихих вечеров</h1>
        <p>
          Мягкие формы и спокойные оттенки. Каждую вещь можно повернуть
          и рассмотреть со всех сторон, прежде чем выбрать.
        </p>
      </section>

      <section className="grid">
        {PRODUCTS.map((p) => (
          <button key={p.id} className="card" onClick={() => onOpen(p)}>
            <div className="thumb" style={{ background: p.tint }}>
              <Viewer3D kind={p.kind} color={p.colors[0].hex} label={p.name} preview />
            </div>
            <h2>{p.name}</h2>
            <div className="card-meta">
              <span className="price">{formatPrice(p.price)}</span>
              <span className="dots">
                {p.colors.map((c) => (
                  <i key={c.name} style={{ background: c.hex }} />
                ))}
              </span>
            </div>
          </button>
        ))}
      </section>
    </>
  );
}
