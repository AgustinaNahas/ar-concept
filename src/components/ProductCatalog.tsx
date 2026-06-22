import { products, type Product } from '../data/products';
import ProductCard from './ProductCard';
import './ProductCatalog.css';

type ProductCatalogProps = {
  onSelect: (product: Product) => void;
};

export default function ProductCatalog({ onSelect }: ProductCatalogProps) {
  return (
    <div className="catalog">
      <header className="catalog__header">
        <p className="catalog__eyebrow">Catálogo AR</p>
        <h1 className="catalog__title">Elige un producto</h1>
        <p className="catalog__subtitle">
          Desliza para explorar y toca uno para verlo en realidad aumentada.
        </p>
      </header>

      <div className="catalog__track" role="list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="catalog__dots" aria-hidden="true">
        {products.map((product) => (
          <span key={product.id} className="catalog__dot" />
        ))}
      </div>
    </div>
  );
}
