import { useEffect, useRef, useState } from 'react';
import '@google/model-viewer';
import type { Product } from '../data/products';
import { useModelViewerSize } from '../hooks/useModelViewerSize';
import { useResponsiveCameraOrbit } from '../hooks/useResponsiveCameraOrbit';
import type { ModelViewerElement } from '../types/model-viewer';
import { publicUrl } from '../utils/publicUrl';
import './ProductCard.css';

const BASE_ROTATION = '30deg';
const HOVER_ROTATION = '60deg';

const viewerStyle = {
  display: 'block',
  width: '100%',
  height: '100%',
  position: 'absolute',
  inset: 0,
} as const;

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const viewerRef = useRef<ModelViewerElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useModelViewerSize(viewerRef);
  const cameraOrbit = useResponsiveCameraOrbit();

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.setAttribute(
      'rotation-per-second',
      isHovered ? HOVER_ROTATION : BASE_ROTATION,
    );
  }, [isHovered]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(product);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className="product-card"
      onClick={() => onSelect(product)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-card__preview">
        <model-viewer
          ref={viewerRef}
          src={publicUrl(product.modelSrc)}
          poster={publicUrl(product.posterSrc)}
          alt={product.name}
          style={viewerStyle}
          auto-rotate
          rotation-per-second={isHovered ? HOVER_ROTATION : BASE_ROTATION}
          camera-orbit={cameraOrbit}
          camera-target="auto auto auto"
          field-of-view="30deg"
          min-camera-orbit="auto auto 55%"
          max-camera-orbit="auto auto 120%"
          shadow-intensity="0"
          exposure="1"
          loading="eager"
          interaction-prompt="none"
          disable-zoom
          touch-action="none"
        />
      </div>
      <div className="product-card__info">
        <h2 className="product-card__name">{product.name}</h2>
        <span className="product-card__cta">Ver en AR →</span>
      </div>
    </div>
  );
}
