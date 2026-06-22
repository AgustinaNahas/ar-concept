import { useEffect, useState } from 'react';
import { getResponsiveCameraOrbit } from '../utils/cameraOrbit';

const DESKTOP_MIN_WIDTH = 768;

export function useResponsiveCameraOrbit(): string {
  const [orbit, setOrbit] = useState(getResponsiveCameraOrbit);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`);
    const update = () => setOrbit(getResponsiveCameraOrbit());

    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return orbit;
}
