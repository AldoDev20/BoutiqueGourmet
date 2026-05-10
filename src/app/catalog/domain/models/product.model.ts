export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  min_stock: number;
  category: { name: string };
  producer: { name: string; bio: string; region?: string };
  images: { id?: number; url: string }[];
  description?: string;
  [key: string]: any;
}
