export type ModelViewerElement = HTMLElement & {
  canActivateAR?: boolean;
  activateAR?: () => void;
  cameraTarget?: string;
  cameraOrbit?: string;
  fieldOfView?: string;
  jumpCameraToGoal?: () => void;
};
