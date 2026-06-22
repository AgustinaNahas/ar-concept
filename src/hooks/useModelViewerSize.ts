import { useLayoutEffect, type RefObject } from 'react';
import type { ModelViewerElement } from '../types/model-viewer';

/** model-viewer no entiende className de React; forzamos tamaño real del contenedor. */
export function useModelViewerSize(
  viewerRef: RefObject<ModelViewerElement | null>,
): void {
  useLayoutEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const applySize = () => {
      const parent = viewer.parentElement;
      if (!parent) return;

      const { width, height } = parent.getBoundingClientRect();
      viewer.style.display = 'block';
      viewer.style.width = `${width}px`;
      viewer.style.height = `${height}px`;
    };

    applySize();

    const observer = new ResizeObserver(applySize);
    observer.observe(viewer.parentElement!);

    return () => observer.disconnect();
  }, [viewerRef]);
}
