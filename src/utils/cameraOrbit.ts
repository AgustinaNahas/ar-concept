const DESKTOP_MIN_WIDTH = 768;

/** Radio de órbita: mayor % = cámara más lejos = modelo más chico. */
export function getResponsiveOrbitRadius(): string {
  if (typeof window === 'undefined') return '125%';
  return window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`).matches
    ? '100%'
    : '125%';
}

export function getResponsiveCameraOrbit(): string {
  return `0deg 82deg ${getResponsiveOrbitRadius()}`;
}
