import { useEffect, useState } from "react";
import { useOrders } from "../hooks/useOrders";
import { useAuth } from "../contexts/AuthContext";

type RatingsMap = Record<string, number>;

export function MyOrders() {
  const { data: orders, isLoading } = useOrders();
  const { user } = useAuth();
  const [ratings, setRatings] = useState<RatingsMap>({});

  // Carrega avaliações salvas no localStorage para o usuário logado
  useEffect(() => {
    if (!user) return;
    const key = `ecommerce-ratings-${user.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setRatings(JSON.parse(saved));
      } catch {
        setRatings({});
      }
    }
  }, [user]);

  function persistRatings(next: RatingsMap) {
    setRatings(next);
    if (!user) return;
    const key = `ecommerce-ratings-${user.id}`;
    localStorage.setItem(key, JSON.stringify(next));
  }

  function handleRate(productName: string, value: number) {
    const next: RatingsMap = {
      ...ratings,
      [productName]: value,
    };
    persistRatings(next);
  }

  if (isLoading) return <p>Carregando...</p>;
  if (!orders?.length) return <p>Você ainda não tem pedidos.</p>;

  return (
    <div>
      <h1 className="page-title">Meus pedidos</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="flex justify-between mb-2">
              <span>Pedido #{order.id}</span>
              <span className="text-xs text-muted">
                {new Date(order.createdAt).toLocaleDateString()} —{" "}
                {order.status}
              </span>
            </div>

            <p className="text-sm mb-2">
              Itens do pedido (apenas produtos comprados podem ser avaliados):
            </p>
            <ul className="text-xs" style={{ paddingLeft: 16 }}>
              {order.items.map((i, idx) => {
                const currentRating = ratings[i.productName] ?? 0;
                return (
                  <li key={idx} style={{ marginBottom: 8 }}>
                    <div>
                      {i.productName} x {i.quantity} — R${" "}
                      {i.price.toFixed(2)}
                    </div>
                    {/* Avaliação com estrelas disponível SOMENTE em produtos comprados */}
                    <div className="rating-stars" style={{ marginTop: 4 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRate(i.productName, star)}
                          style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            fontSize: 16,
                            padding: 0,
                            marginRight: 2,
                            color:
                              star <= currentRating ? "#facc15" : "#d1d5db",
                          }}
                          aria-label={`Avaliar ${i.productName} com ${star} estrela(s)`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
