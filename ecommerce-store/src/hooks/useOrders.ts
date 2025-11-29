import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";

export interface OrderItem {
  product: {
    id: string;
    name: string;
    price: number;
  };
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: string;
  items: OrderItem[];
  total: number;
}

export function useOrders() {
  const { user } = useAuth();

  return useQuery<Order[]>({
    queryKey: ["orders", user?.id],

    enabled: !!user, // só busca quando tiver usuário

    queryFn: async () => {
      const res = await api.get(`/orders/customer/${user!.id}`);
      return res.data;
    },

    initialData: [],
  });
}
