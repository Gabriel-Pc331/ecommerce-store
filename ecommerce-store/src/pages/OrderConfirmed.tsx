import { useParams, Link } from "react-router-dom";
import "./OrderConfirmed.css";

export default function OrderConfirmed() {
  const { id } = useParams();

  return (
    <div className="order-confirmed-root">
      <h1>Pedido Confirmado! 🎉</h1>

      <p>Seu pedido foi registrado com sucesso.</p>

      <h3>Código do pedido:</h3>
      <div className="order-box">{id}</div>

      <Link className="btn-back" to="/orders">
        Ver meus pedidos
      </Link>
      <Link className="btn-home" to="/">
        Voltar ao catálogo
      </Link>
    </div>
  );
}
