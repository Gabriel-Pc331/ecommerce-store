import { useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/products/ProductCard";
import "./Home.css";

export function Home() {
  const { data: categories } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    undefined
  );
  const [search, setSearch] = useState("");

  const { data: products, isLoading } = useProducts(selectedCategory, search);

  return (
    <div className="home-root">
      <header className="home-header">
        <h1 className="home-title">Catálogo de produtos</h1>
        <p className="home-subtitle">
          Explore os produtos disponíveis na CLICKSHOP.
        </p>
      </header>

      {/* CATEGORIAS */}
      <div className="home-categories">
        <button
          className={
            !selectedCategory ? "cat-pill cat-pill-active" : "cat-pill"
          }
          onClick={() => setSelectedCategory(undefined)}
        >
          Todas
        </button>

        {categories?.map((cat) => (
          <button
            key={cat.id}
            className={
              selectedCategory === cat.id
                ? "cat-pill cat-pill-active"
                : "cat-pill"
            }
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* BUSCA */}
      <div className="home-search">
        <input
          type="text"
          placeholder="Buscar produto por nome ou descrição..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* LISTA DE PRODUTOS */}
      <section className="home-products">
        {isLoading && <p>Carregando produtos...</p>}

        {!isLoading && products && products.length === 0 && (
          <p className="home-empty">
            Nenhum produto encontrado para os filtros selecionados.
          </p>
        )}

        <div className="home-grid">
          {products?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
