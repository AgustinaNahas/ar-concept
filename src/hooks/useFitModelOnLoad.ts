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

    const handleLoad = () => fitModelToView(viewer);

    viewer.addEventListener('load', handleLoad);
    return () => viewer.removeEventListener('load', handleLoad);
  }, [viewerRef, dependency]);
}
