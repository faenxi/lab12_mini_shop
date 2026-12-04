import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useCheckout } from '../hooks/useCheckout';
import { checkoutSchema, type CheckoutFormValues } from '../schemas/checkoutSchema';
import { useCartStore } from '../store/cartStore';
import { ErrorState } from './ErrorState';
import { FormField } from './FormField';

interface Props {
  onSuccess: (orderId: number, total: number) => void;
}

// Форма 1: оформлення замовлення (реальна предметна операція)
export function CheckoutForm({ onSuccess }: Props) {
  const items = useCartStore((s) => s.items);
  const checkout = useCheckout();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({ resolver: zodResolver(checkoutSchema) });

  const send = () =>
    checkout.mutate(
      { products: items.map((i) => ({ id: i.id, quantity: i.quantity })) },
      { onSuccess: (order) => onSuccess(order.id, order.total) },
    );

  return (
    <form onSubmit={handleSubmit(send)} noValidate>
      <h2 className="h5">Оформлення замовлення</h2>
      <FormField id="name" label="Ім’я" error={errors.name?.message}>
        <input id="name" className="form-control" {...register('name')} />
      </FormField>
      <FormField id="email" label="Email" error={errors.email?.message}>
        <input id="email" type="email" className="form-control" {...register('email')} />
      </FormField>
      <FormField id="address" label="Адреса доставки" error={errors.address?.message}>
        <input id="address" className="form-control" {...register('address')} />
      </FormField>

      {checkout.isError && (
        <ErrorState message="Не вдалося оформити замовлення." onRetry={send} />
      )}

      <button type="submit" className="btn btn-success" disabled={checkout.isPending}>
        {checkout.isPending ? 'Відправляємо...' : 'Оформити замовлення'}
      </button>
    </form>
  );
}
