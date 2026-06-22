import { useRef, useState } from 'react';
import '@google/model-viewer';
import type { Product } from '../data/products';
import { useFitModelOnLoad } from '../hooks/useFitModelOnLoad';
import type { ModelViewerElement } from '../types/model-viewer';
import { publicUrl } from '../utils/publicUrl';
import './ProductCard.css';

const BASE_ROTATION = '30deg';
const HOVER_ROTATION = '37.5deg';

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const viewerRef = useRef<ModelViewerElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useFitModelOnLoad(viewerRef, product.modelSrc);

  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onSelect(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-card__preview">
        <model-viewer
          ref={viewerRef}
          src={publicUrl(product.modelSrc)}
          poster={publicUrl(product.posterSrc)}
          alt={product.name}
          auto-rotate
          rotation-per-second={isHovered ? HOVER_ROTATION : BASE_ROTATION}
          camera-orbit="0deg 75deg auto"
          field-of-view="auto"
          min-camera-orbit="auto auto 60%"
          max-camera-orbit="auto auto 160%"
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
