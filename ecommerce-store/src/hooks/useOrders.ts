import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: string;
  items: OrderItem[];
}

export function useOrders() {
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await api.get("/orders/my"); // ajuste se sua rota for outra
      return res.data;
    },
    initialData: [],
  });
}
