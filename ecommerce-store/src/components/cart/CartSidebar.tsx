import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import "./CartSidebar.css";

export function CartSidebar() {
  const { items, totalItems, totalPrice, addToCart, removeFromCart } =
    useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    if (!items.length) return;
    if (!user) {
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  }

  return (
    <aside className="cart-box">
      <h3 className="cart-title">Carrinho ({totalItems})</h3>

      <div className="cart-items">
        {items.map((i) => (
          <div key={i.product.id} className="cart-row">
            <span className="cart-name">{i.product.name}</span>
            <div className="cart-qty">
              <button onClick={() => removeFromCart(i.product.id)}>-</button>
              <span>{i.quantity}</span>
              <button onClick={() => addToCart(i.product)}>+</button>
            </div>
          </div>
        ))}

        {!items.length && (
          <p className="cart-empty">Seu carrinho está vazio.</p>
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total-line">
          <span>Total</span>
          <strong>R$ {totalPrice.toFixed(2)}</strong>
        </div>

        <button
          className="cart-checkout-btn"
          onClick={handleCheckout}
          disabled={!items.length}
        >
          Finalizar pedido
        </button>
      </div>
    </aside>
  );
}
