export type FurnitureKind = "sofa" | "armchair" | "table" | "lamp";

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
  size: string;
  kind: FurnitureKind;
  tint: string;
  colors: ColorOption[];
}

export interface CartItem {
  uid: number;
  productId: string;
  name: string;
  price: number;
  colorName: string;
}
