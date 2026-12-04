import { http } from '../api/http';
import type { Order, OrderInput } from '../types/shop';

interface CartDto {
  id: number;
  total: number;
  totalQuantity: number;
}

export const orderRepository = {
  // DummyJSON: замовлення = кошик (POST /carts/add)
  async create(input: OrderInput): Promise<Order> {
    const dto = await http<CartDto>('/carts/add', {
      method: 'POST',
      body: JSON.stringify({ userId: 1, products: input.products }),
    });
    return { id: dto.id, total: dto.total, totalQuantity: dto.totalQuantity };
  },
};
