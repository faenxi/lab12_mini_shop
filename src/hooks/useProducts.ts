import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productRepository } from '../repositories/productRepository';
import type { ProductsQuery } from '../types/shop';

// Опції запиту на один товар (використовуються і в useQuery, і в useQueries)
export const productQueryOptions = (id: number) =>
  queryOptions({
    queryKey: ['product', id],
    queryFn: () => productRepository.getById(id),
  });

export function useProducts(query: ProductsQuery) {
  return useQuery({
    queryKey: ['products', query],
    queryFn: () => productRepository.getList(query),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: number) {
  return useQuery({ ...productQueryOptions(id), enabled: Number.isInteger(id) && id > 0 });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => productRepository.getCategories(),
    staleTime: 1000 * 60 * 60,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productRepository.create,
    // після створення оновлюємо списки товарів
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });
}
