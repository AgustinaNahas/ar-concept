import '@google/model-viewer';
import type { Product } from '../data/products';
import { publicUrl } from '../utils/publicUrl';
import './ProductCard.css';

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onSelect(product)}
    >
      <div className="product-card__preview">
        <model-viewer
          src={publicUrl(product.modelSrc)}
          scale={product.scale}
          poster={publicUrl(product.posterSrc)}
          alt={product.name}
          auto-rotate
          rotation-per-second="30deg"
          shadow-intensity="1"
          exposure="1"
          loading="lazy"
          interaction-prompt="none"
          disable-zoom
          touch-action="none"
          className="product-card__model"
        />
      </div>
      <div className="product-card__info">
        <h2 className="product-card__name">{product.name}</h2>
        <span className="product-card__cta">Ver en AR →</span>
      </div>
    </button>
  );
}
