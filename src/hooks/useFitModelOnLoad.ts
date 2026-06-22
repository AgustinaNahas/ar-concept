import { useEffect, type RefObject } from 'react';
import type { ModelViewerElement } from '../types/model-viewer';
import { fitModelToView } from '../utils/fitModelToView';

export function useFitModelOnLoad(
  viewerRef: RefObject<ModelViewerElement | null>,
  dependency?: string,
): void {
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const scheduleFit = () => {
      requestAnimationFrame(() => fitModelToView(viewer));
    };

    viewer.addEventListener('load', scheduleFit);

    const observer = new ResizeObserver(scheduleFit);
    observer.observe(viewer);

    return () => {
      viewer.removeEventListener('load', scheduleFit);
      observer.disconnect();
    };
  }, [viewerRef, dependency]);
}
