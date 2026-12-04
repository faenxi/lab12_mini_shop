import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types/shop';
import { FavoriteButton } from './FavoriteButton';

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((s) => s.add);
  return (
    <div className="card h-100">
      {product.image && (
        <img src={product.image} alt={product.title} className="card-img-top p-2" style={{ height: 180, objectFit: 'contain' }} />
      )}
      <div className="card-body d-flex flex-column">
        <small className="text-body-secondary">{product.category}</small>
        <h2 className="h6 card-title">
          <Link to={`/products/${product.id}`} className="text-decoration-none">
            {product.title}
          </Link>
        </h2>
        <p className="mb-1">★ {product.rating.toFixed(1)}</p>
        <p className="fw-bold fs-5 mt-auto">${product.price}</p>
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            У кошик
          </button>
          <FavoriteButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
