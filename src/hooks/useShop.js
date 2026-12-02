import { useQuery } from '@tanstack/react-query';
import * as api from '../api/api.js';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: api.fetchCategories,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => api.fetchProducts(params),
    placeholderData: (prev) => prev, // при смене фильтра не мигаем пустотой
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => api.fetchProduct(id),
  });
}
