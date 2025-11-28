import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Product } from "./useProducts";

export function useProduct(id?: string) {
  return useQuery<Product>({
    queryKey: ["product", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await api.get(`/products/${id}`);
      return res.data;
    },
  });
}
