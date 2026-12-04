import { useQueries } from '@tanstack/react-query';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ProductCard } from '../components/ProductCard';
import { productQueryOptions } from '../hooks/useProducts';
import { useFavoritesStore } from '../store/favoritesStore';
import type { Product } from '../types/shop';

export default function FavoritesPage() {
  const ids = useFavoritesStore((s) => s.ids);
  // Для кожного id в обраному — окремий запит (server state)
  const results = useQueries({ queries: ids.map((id) => productQueryOptions(id)) });

  if (ids.length === 0) {
    return <EmptyState title="В обраному поки нічого немає" />;
  }

  const isPending = results.some((r) => r.isPending);
  const failed = results.filter((r) => r.isError);
  const products = results.flatMap((r) => (r.data ? [r.data as Product] : []));

  return (
    <>
      <h1 className="h3 mb-3">Обране</h1>
      {isPending && <LoadingState text="Завантаження обраних товарів..." />}
      {failed.length > 0 && (
        <ErrorState
          message="Деякі товари не вдалося завантажити."
          onRetry={() => failed.forEach((r) => r.refetch())}
        />
      )}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
        {products.map((product) => (
          <div className="col" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </>
  );
}
