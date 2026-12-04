// Repository: ховає від UI деталі API (URL-и, формат відповідей DummyJSON).
import { http } from '../api/http';
import type {
  Category,
  NewProductInput,
  Product,
  ProductsPage,
  ProductsQuery,
  SortValue,
} from '../types/shop';

export const PAGE_SIZE = 12;

// Так виглядає товар у відповіді DummyJSON
interface ProductDto {
  id: number;
  title: string;
  description?: string;
  category?: string;
  price: number;
  rating?: number;
  stock?: number;
  brand?: string;
  thumbnail?: string;
  images?: string[];
}

interface ProductsResponseDto {
  products: ProductDto[];
  total: number;
}

interface CategoryDto {
  slug: string;
  name: string;
}

// Перетворення формату API у модель UI
function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description ?? '',
    category: dto.category ?? '',
    price: dto.price,
    rating: dto.rating ?? 0,
    stock: dto.stock ?? 0,
    brand: dto.brand ?? 'Без бренду',
    image: dto.thumbnail ?? '',
    images: dto.images ?? [],
  };
}

const SORT_MAP: Record<Exclude<SortValue, ''>, { sortBy: string; order: string }> = {
  'price-asc': { sortBy: 'price', order: 'asc' },
  'price-desc': { sortBy: 'price', order: 'desc' },
  'rating-desc': { sortBy: 'rating', order: 'desc' },
  'title-asc': { sortBy: 'title', order: 'asc' },
};

export const productRepository = {
  async getList(query: ProductsQuery): Promise<ProductsPage> {
    // Пошук і категорія — різні endpoint-и API, тому використовуємо щось одне
    let path = '/products';
    if (query.q) path = '/products/search';
    else if (query.category) path = `/products/category/${encodeURIComponent(query.category)}`;

    const params = new URLSearchParams({
      limit: String(PAGE_SIZE),
      skip: String((query.page - 1) * PAGE_SIZE),
    });
    if (query.q) params.set('q', query.q);
    if (query.sort) {
      params.set('sortBy', SORT_MAP[query.sort].sortBy);
      params.set('order', SORT_MAP[query.sort].order);
    }

    const data = await http<ProductsResponseDto>(`${path}?${params.toString()}`);
    return { items: data.products.map(toProduct), total: data.total, pageSize: PAGE_SIZE };
  },

  async getById(id: number): Promise<Product> {
    const dto = await http<ProductDto>(`/products/${id}`);
    return toProduct(dto);
  },

  async getCategories(): Promise<Category[]> {
    const data = await http<CategoryDto[]>('/products/categories');
    return data.map((c) => ({ slug: c.slug, name: c.name }));
  },

  async create(input: NewProductInput): Promise<Product> {
    const dto = await http<ProductDto>('/products/add', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    // API повертає лише те, що ми надіслали, + id
    return toProduct({ ...input, ...dto });
  },
};
