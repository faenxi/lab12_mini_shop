import { useMutation } from '@tanstack/react-query';
import { orderRepository } from '../repositories/orderRepository';
import { useCartStore } from '../store/cartStore';

export function useCheckout() {
  const clearCart = useCartStore((s) => s.clear);
  return useMutation({
    mutationFn: orderRepository.create,
    onSuccess: () => clearCart(),
  });
}
