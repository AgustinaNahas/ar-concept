import type { ModelViewerElement } from '../types/model-viewer';
import { getResponsiveCameraOrbit } from './cameraOrbit';

/** Reencuadra usando el sistema nativo de model-viewer tras cargar o redimensionar. */
export function fitModelToView(viewer: ModelViewerElement): void {
  const rect = viewer.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return;

  viewer.cameraTarget = 'auto auto auto';
  viewer.fieldOfView = '30deg';
  viewer.cameraOrbit = getResponsiveCameraOrbit();
  viewer.jumpCameraToGoal?.();
}
