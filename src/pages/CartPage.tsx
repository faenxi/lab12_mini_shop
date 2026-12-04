import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckoutForm } from '../components/CheckoutForm';
import { EmptyState } from '../components/EmptyState';
import { useCartStore } from '../store/cartStore';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const remove = useCartStore((s) => s.remove);
  // Успішне замовлення (кошик після нього очищується)
  const [order, setOrder] = useState<{ id: number; total: number } | null>(null);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (order) {
    return (
      <div className="alert alert-success" role="status">
        <h1 className="h4">Дякуємо за замовлення!</h1>
        <p className="mb-2">
          Номер замовлення: {order.id}. Сума: ${order.total}.
        </p>
        <Link to="/" className="btn btn-success">
          Продовжити покупки
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState title="Кошик порожній">
        <Link to="/" className="btn btn-primary">
          Перейти до каталогу
        </Link>
      </EmptyState>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <h1 className="h3 mb-3">Кошик</h1>
        <ul className="list-group">
          {items.map((item) => (
            <li key={item.id} className="list-group-item d-flex align-items-center gap-3">
              {item.image && <img src={item.image} alt="" width={50} height={50} style={{ objectFit: 'contain' }} />}
              <div className="flex-grow-1">
                <Link to={`/products/${item.id}`} className="text-decoration-none">
                  {item.title}
                </Link>
                <div className="text-body-secondary">${item.price}</div>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  aria-label="Менше"
                  onClick={() => setQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  aria-label="Більше"
                  onClick={() => setQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => remove(item.id)}>
                Видалити
              </button>
            </li>
          ))}
        </ul>
        <p className="fs-4 fw-bold mt-3">Разом: ${total.toFixed(2)}</p>
      </div>
      <div className="col-lg-5">
        <CheckoutForm onSuccess={(id, sum) => setOrder({ id, total: sum })} />
      </div>
    </div>
  );
}
