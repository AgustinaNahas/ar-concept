import { useCallback, useEffect, useRef, useState } from 'react';
import '@google/model-viewer';
import type { ModelViewerElement } from '../types/model-viewer';
import { isIOS } from '../utils/device';
import './ARViewer.css';

type ARViewerProps = {
  modelSrc: string;
  iosSrc: string;
  posterSrc: string;
  productName: string;
  scale: string;
  onBack?: () => void;
};

export default function ARViewer({
  modelSrc,
  iosSrc,
  posterSrc,
  productName,
  scale,
  onBack,
}: ARViewerProps) {
  const viewerRef = useRef<ModelViewerElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [arSupported, setArSupported] = useState(false);

  const updateArSupport = useCallback(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    // Chrome iOS exige ios-src; Safari puede generar USDZ desde GLB.
    const supported = viewer.canActivateAR || (isIOS() && Boolean(iosSrc));
    setArSupported(supported);
  }, [iosSrc]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleLoad = () => {
      setIsLoading(false);
      updateArSupport();
    };
    const handleError = () => setIsLoading(false);

    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);
    viewer.addEventListener('ar-status', updateArSupport);

    updateArSupport();

    return () => {
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
      viewer.removeEventListener('ar-status', updateArSupport);
    };
  }, [updateArSupport]);

  const handleViewInAr = useCallback(() => {
    // Debe ejecutarse en el gesto del usuario (requerido por iOS Quick Look).
    viewerRef.current?.activateAR?.();
  }, []);

  return (
    <div className="ar-viewer">
      {onBack && (
        <button
          type="button"
          className="ar-viewer__back"
          onClick={onBack}
          aria-label="Volver al catálogo"
        >
          ← Catálogo
        </button>
      )}

      <model-viewer
        ref={viewerRef}
        src={modelSrc}
        ios-src={iosSrc}
        scale={scale}
        poster={posterSrc}
        alt={productName}
        ar
        ar-modes="quick-look scene-viewer webxr"
        ar-scale="auto"
        camera-controls
        touch-action="pan-y"
        auto-rotate
        auto-rotate-delay="2000"
        rotation-per-second="20deg"
        shadow-intensity="1"
        exposure="1"
        loading="eager"
        reveal="auto"
        interaction-prompt="auto"
        className="ar-viewer__model"
      >
        <div slot="poster" className="ar-viewer__poster">
          <img src={posterSrc} alt="" aria-hidden="true" />
        </div>

        <button
          slot="ar-button"
          type="button"
          className="ar-viewer__ar-slot-button"
          aria-label="Ver en realidad aumentada"
        >
          Ver en AR
        </button>

        <div slot="progress-bar" className="ar-viewer__progress">
          <div className="ar-viewer__progress-bar" />
        </div>
      </model-viewer>

      {isLoading && (
        <div className="ar-viewer__loading" aria-live="polite">
          <div className="ar-viewer__spinner" />
          <span>Cargando modelo…</span>
        </div>
      )}

      <div className="ar-viewer__ui">
        <p className="ar-viewer__title">{productName}</p>
        {arSupported && (
          <button
            type="button"
            className="ar-viewer__cta"
            onClick={handleViewInAr}
          >
            Ver en AR
          </button>
        )}
      </div>
    </div>
  );
}
