import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";

export function useFavorites() {
  const queryClient = useQueryClient();

  const list = useQuery<string[]>({
    queryKey: ["favorites"],
    queryFn: async () => {
      const res = await api.get("/favorites/my"); // ajuste rota
      return res.data.map((f: { productId: string }) => f.productId);
    },
    initialData: [],
  });

  const toggle = useMutation({
    mutationFn: async (productId: string) => {
      await api.post("/favorites/toggle", { productId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  return { favorites: list.data, toggleFavorite: toggle.mutate };
}
