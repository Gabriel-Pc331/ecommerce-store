import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  categoryId: string;
}

export function useProducts(categoryId?: string, search?: string) {
  return useQuery<Product[]>({
    queryKey: ["products", { categoryId, search }],
    queryFn: async () => {
      const params: Record<string, string> = {};
      if (categoryId) params.categoryId = categoryId;
      if (search) params.search = search;

      const res = await api.get("/products", { params });
      return res.data;
    },
    initialData: [],
  });
}
