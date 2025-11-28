import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../hooks/useFavorites";
import "./ProductDetail.css";
import type { Product } from "../hooks/useProducts";

export function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading } = useProduct(id!);
  const { addToCart } = useCart();
 const { toggleFavorite } = useFavorites();


  if (isLoading || !product) return <p>Carregando...</p>;

  function addToFavorites(product: Product): void {
    throw new Error("Function not implemented.");
  }

  return (
    <div className="product-detail-root">
      <h1 className="pd-title">{product.name}</h1>

      <span className="pd-price">
        R$ {Number(product.price).toFixed(2)}
      </span>

      <p className="pd-installments">em até 10x sem juros (simulação)</p>

      <p className="pd-description">{product.description}</p>

      <div className="pd-buttons">
        <button
          className="pd-btn-primary"
          onClick={() => addToCart(product)}
        >
          Adicionar ao carrinho
        </button>

        <button
          className="pd-btn-secondary"
          onClick={() => addToFavorites(product)}
        >
          Adicionar aos favoritos
        </button>
      </div>
    </div>
  );
}
