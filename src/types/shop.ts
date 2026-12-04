// Моделі, які використовує UI (не залежать від формату API)

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  brand: string;
  image: string;
  images: string[];
}

export interface Category {
  slug: string;
  name: string;
}

export type SortValue = '' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc';

export interface ProductsQuery {
  q: string;
  category: string;
  sort: SortValue;
  page: number;
}

export interface ProductsPage {
  items: Product[];
  total: number;
  pageSize: number;
}

export interface NewProductInput {
  title: string;
  description: string;
  category: string;
  price: number;
}

export interface OrderInput {
  products: { id: number; quantity: number }[];
}

export interface Order {
  id: number;
  total: number;
  totalQuantity: number;
}
