import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { Pagination } from '../components/Pagination';
import { ProductCard } from '../components/ProductCard';
import { useCategories, useProducts } from '../hooks/useProducts';
import type { SortValue } from '../types/shop';

const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: '', label: 'Без сортування' },
  { value: 'price-asc', label: 'Ціна: від дешевих' },
  { value: 'price-desc', label: 'Ціна: від дорогих' },
  { value: 'rating-desc', label: 'Рейтинг' },
  { value: 'title-asc', label: 'Назва А–Я' },
];

function parseSort(value: string | null): SortValue {
  return SORT_OPTIONS.some((o) => o.value === value) ? (value as SortValue) : '';
}

// Параметри (q, category, sort, page) живуть в URL — query params
export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const sort = parseSort(params.get('sort'));
  const page = Math.max(1, Number(params.get('page')) || 1);

  const products = useProducts({ q, category, sort, page });
  const categories = useCategories();

  // Оновлює потрібні параметри в URL (порожнє значення — параметр видаляється)
  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next);
  };

  const totalPages = products.data ? Math.ceil(products.data.total / products.data.pageSize) : 1;

  return (
    <>
      <h1 className="h3 mb-3">Каталог товарів</h1>

      <div className="row g-2 mb-4">
        <form
          key={q}
          className="col-md-5 d-flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const value = String(new FormData(e.currentTarget).get('q') ?? '').trim();
            update({ q: value, category: '', page: '' });
          }}
        >
          <input
            name="q"
            defaultValue={q}
            className="form-control"
            placeholder="Пошук товарів..."
            aria-label="Пошук товарів"
          />
          <button type="submit" className="btn btn-primary">
            Знайти
          </button>
        </form>
        <div className="col-md-4">
          <select
            className="form-select"
            aria-label="Категорія"
            value={category}
            onChange={(e) => update({ category: e.target.value, q: '', page: '' })}
          >
            <option value="">Усі категорії</option>
            {categories.data?.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            aria-label="Сортування"
            value={sort}
            onChange={(e) => update({ sort: e.target.value, page: '' })}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {products.isPending && <LoadingState text="Завантаження товарів..." />}

      {products.isError && (
        <ErrorState message="Не вдалося завантажити товари." onRetry={() => products.refetch()} />
      )}

      {products.isSuccess && products.data.items.length === 0 && (
        <EmptyState title="Нічого не знайдено">
          <p>Спробуйте змінити пошуковий запит або категорію.</p>
        </EmptyState>
      )}

      {products.isSuccess && products.data.items.length > 0 && (
        <>
          <p className="text-body-secondary">
            Знайдено: {products.data.total} {products.isFetching && '(оновлення...)'}
          </p>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
            {products.data.items.map((product) => (
              <div className="col" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(p) => update({ page: p === 1 ? '' : String(p) })}
          />
        </>
      )}
    </>
  );
}
