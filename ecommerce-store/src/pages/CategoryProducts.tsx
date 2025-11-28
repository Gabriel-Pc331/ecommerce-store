import { useParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/products/ProductCard";

export function CategoryProducts() {
  const { id } = useParams();
  const { data: products, isLoading } = useProducts(id);

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
        Produtos da categoria
      </h1>
      <div className="grid-products">
        {products?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {products?.length === 0 && (
          <p className="text-muted">Nenhum produto nessa categoria.</p>
        )}
      </div>
    </div>
  );
}
