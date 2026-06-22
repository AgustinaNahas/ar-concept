export type ModelViewerElement = HTMLElement & {
  canActivateAR?: boolean;
  activateAR?: () => void;
  cameraTarget?: string;
  cameraOrbit?: string;
  fieldOfView?: string;
  jumpCameraToGoal?: () => void;
  getDimensions?: () => { x: number; y: number; z: number };
  getCameraOrbit?: () => { theta: number; phi: number; radius: number };
  updateComplete?: Promise<boolean>;
};
