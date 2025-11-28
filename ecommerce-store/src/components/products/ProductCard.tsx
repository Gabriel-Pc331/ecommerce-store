import { Link } from "react-router-dom";
import type { Product } from "../../hooks/useProducts";
import "./ProductCard.css";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const priceNumber = Number(product.price);

  return (
    <Link to={`/product/${product.id}`} className="prod-card">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="prod-image"
          loading="lazy"
        />
      )}

      <div className="prod-body">
        <h3 className="prod-name">{product.name}</h3>
        <p className="prod-desc">{product.description}</p>

        <div className="prod-price-box">
          <span className="prod-price">
            R$ {priceNumber.toFixed(2)}
          </span>
          <span className="prod-installments">
            em até 10x sem juros (simulação)
          </span>
        </div>
      </div>
    </Link>
  );
}
