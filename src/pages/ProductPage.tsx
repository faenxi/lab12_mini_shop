import { Link, useParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { FavoriteButton } from '../components/FavoriteButton';
import { LoadingState } from '../components/LoadingState';
import { useProduct } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';

// Dynamic route: /products/:id
export default function ProductPage() {
  const { id } = useParams();
  const productId = Number(id);
  const { data: product, isPending, isError, refetch } = useProduct(productId);
  const addToCart = useCartStore((s) => s.add);

  return (
    <>
      <Link to="/" className="btn btn-link ps-0">
        ← До каталогу
      </Link>

      {isPending && <LoadingState text="Завантаження товару..." />}
      {isError && <ErrorState message="Не вдалося завантажити товар." onRetry={() => refetch()} />}

      {product && (
        <div className="row g-4">
          <div className="col-md-5">
            {product.image && <img src={product.image} alt={product.title} className="img-fluid" />}
          </div>
          <div className="col-md-7">
            <small className="text-body-secondary">
              {product.category} · {product.brand}
            </small>
            <h1 className="h3">{product.title}</h1>
            <p>{product.description}</p>
            <p className="mb-1">★ {product.rating.toFixed(1)}</p>
            <p className="mb-1">{product.stock > 0 ? `В наявності: ${product.stock}` : 'Немає в наявності'}</p>
            <p className="fs-3 fw-bold">${product.price}</p>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-primary" onClick={() => addToCart(product)}>
                Додати в кошик
              </button>
              <FavoriteButton productId={product.id} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
