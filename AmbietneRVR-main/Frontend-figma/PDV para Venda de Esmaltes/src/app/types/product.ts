export type ProductCategory = 'esmalte' | 'acessorio';
export type ProductType = 'cremoso' | 'metalico' | 'glitter' | 'matte' | 'gel';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  type?: ProductType;
  brand: string;
  color?: string;
  colorHex?: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type PaymentMethod = 'pix' | 'credito' | 'debito';
