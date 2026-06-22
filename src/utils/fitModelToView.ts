import type { ModelViewerElement } from '../types/model-viewer';

/** Encuadra el modelo para que quepa en el visor en desktop y móvil. */
export function fitModelToView(viewer: ModelViewerElement): void {
  viewer.cameraTarget = 'auto auto auto';
  viewer.cameraOrbit = 'auto 75deg auto';
  viewer.fieldOfView = 'auto';
  viewer.jumpCameraToGoal?.();
}
