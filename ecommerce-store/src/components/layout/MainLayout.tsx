import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { CartSidebar } from "../cart/CartSidebar";
import "./MainLayout.css";

export function MainLayout() {
  const { user, signOut } = useAuth();
  const { totalItems } = useCart();

  return (
    <div className="app-root">
      {/* TOPO */}
      <header className="app-header">
        <div className="app-header-inner">
          <Link to="/" className="app-logo">
            CLICKSHOP
          </Link>

          <nav className="app-nav">
            <Link to="/">Catálogo</Link>
            <Link to="/my-orders">Meus pedidos</Link>

            {user && <span className="app-user-email">{user.email}</span>}

            {user ? (
              <button className="app-btn-secondary" onClick={signOut}>
                Sair
              </button>
            ) : (
              <Link to="/login" className="app-btn-secondary">
                Entrar
              </Link>
            )}

            <span className="app-cart-pill">
              Itens: <strong>{totalItems}</strong>
            </span>
          </nav>
        </div>
      </header>

      {/* CONTEÚDO + CARRINHO */}
      <div className="app-layout-main">
        <main className="app-page">
          <Outlet />
        </main>

        <aside className="app-sidebar">
          <CartSidebar />
        </aside>
      </div>
    </div>
  );
}
