import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../lib/api";
import "./Checkout.css";

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleConfirm() {
    try {
      if (!user) {
        alert("Você precisa estar logado para finalizar o pedido.");
        return;
      }

      await api.post("/orders", {
        customerId: user.id, // 🔥 AGORA ENVIA O CLIENTE!
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        })),
      });

      clearCart();
      alert("Pedido realizado com sucesso!");
      navigate("/my-orders");

    } catch (err: any) {
      console.error(err.response?.data || err);
      alert("Erro ao finalizar o pedido.");
    }
  }

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Finalizar compra</h1>

      <div className="checkout-box">
        <h2 className="checkout-subtitle">Itens do pedido</h2>

        <ul className="checkout-list">
          {items.map((item) => (
            <li key={item.product.id} className="checkout-item">
              <span className="checkout-name">{item.product.name}</span>
              <span className="checkout-qty">x{item.quantity}</span>
              <span className="checkout-price">
                R$ {(item.product.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <div className="checkout-total-line" />

        <div className="checkout-total">
          <span>Total da compra:</span>
          <strong>R$ {totalPrice.toFixed(2)}</strong>
        </div>

        <button className="checkout-button" onClick={handleConfirm}>
          Confirmar pedido
        </button>
      </div>
    </div>
  );
}
