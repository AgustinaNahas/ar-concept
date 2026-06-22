import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { ModelViewerElement } from './model-viewer';

type ModelViewerAttributes = DetailedHTMLProps<
  HTMLAttributes<ModelViewerElement>,
  ModelViewerElement
> & {
  src?: string;
  poster?: string;
  alt?: string;
  ar?: boolean | '';
  'ar-modes'?: string;
  'ar-scale'?: string;
  'camera-controls'?: boolean | '';
  'touch-action'?: string;
  'auto-rotate'?: boolean | '';
  'rotation-per-second'?: string;
  'auto-rotate-delay'?: string | number;
  'shadow-intensity'?: string | number;
  'environment-image'?: string;
  exposure?: string | number;
  loading?: 'auto' | 'lazy' | 'eager';
  reveal?: 'auto' | 'manual';
  'interaction-prompt'?: 'auto' | 'when-focused' | 'none';
  'disable-zoom'?: boolean | '';
  style?: React.CSSProperties;
  'ios-src'?: string;
  scale?: string;
  'camera-orbit'?: string;
  'camera-target'?: string;
  'field-of-view'?: string;
  'min-camera-orbit'?: string;
  'max-camera-orbit'?: string;
  'max-field-of-view'?: string;
  'min-field-of-view'?: string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': ModelViewerAttributes;
    }
  }
}
