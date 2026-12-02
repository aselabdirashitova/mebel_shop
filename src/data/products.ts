import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "sofa",
    name: "Диван «Лейк»",
    price: 89000,
    desc: "Двухместный диван с мягкими подушками и широкими подлокотниками. Обивка из плотного льна, ножки из бука, съёмные чехлы.",
    size: "220 × 95 × 85 см",
    kind: "sofa",
    tint: "#f3e4e1",
    colors: [
      { name: "Пудра", hex: "#e7c6c2" },
      { name: "Мокко", hex: "#b59381" },
      { name: "Шалфей", hex: "#a9b7a0" },
    ],
  },
  {
    id: "armchair",
    name: "Кресло «Вереск»",
    price: 45000,
    desc: "Низкое округлое кресло с глубоким сиденьем. Подходит для чтения у окна. Ткань мягкая и не скатывается.",
    size: "85 × 80 × 88 см",
    kind: "armchair",
    tint: "#f1e9e4",
    colors: [
      { name: "Роза", hex: "#d6a5a3" },
      { name: "Сливки", hex: "#efe4d8" },
      { name: "Лаванда", hex: "#bdb0c9" },
    ],
  },
  {
    id: "table",
    name: "Стол «Ольха»",
    price: 62000,
    desc: "Обеденный стол из массива с мягкими краями и тонкими ножками. Столешница из цельной доски.",
    size: "160 × 90 × 76 см",
    kind: "table",
    tint: "#efe7dc",
    colors: [
      { name: "Берёза", hex: "#e6d2b5" },
      { name: "Орех", hex: "#7a5a46" },
      { name: "Ясень", hex: "#cdb49a" },
    ],
  },
  {
    id: "lamp",
    name: "Торшер «Луна»",
    price: 18500,
    desc: "Торшер с плиссированным абажуром. Тёплый рассеянный свет, латунные детали.",
    size: "Высота 150 см",
    kind: "lamp",
    tint: "#eaf0e8",
    colors: [
      { name: "Жемчуг", hex: "#f6eee4" },
      { name: "Пудра", hex: "#eccfca" },
      { name: "Мята", hex: "#cfe2d3" },
    ],
  },
];

export const findProduct = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);
