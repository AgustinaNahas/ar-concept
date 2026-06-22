export type Product = {
  id: string;
  name: string;
  modelSrc: string;
  iosSrc: string;
  posterSrc: string;
  /** Escala aplicada a los archivos .glb y .usdz. Tras cambiar, ejecuta `npm run prepare-models`. */
  scale: string;
};

export const products: Product[] = [
  {
    id: 'mug',
    name: 'Coffee Mug',
    modelSrc: '/models/mug.glb',
    iosSrc: '/models/mug.usdz',
    posterSrc: '/poster/mug-poster.svg',
    scale: '1 1 1',
  },
  {
    id: 'book',
    name: 'Book',
    modelSrc: '/models/book.glb',
    iosSrc: '/models/book.usdz',
    posterSrc: '/poster/book-poster.svg',
    scale: '0.02 0.02 0.02',
  },
  {
    id: 'mouse',
    name: 'Mouse',
    modelSrc: '/models/mouse.glb',
    iosSrc: '/models/mouse.usdz',
    posterSrc: '/poster/mouse-poster.svg',
    scale: '0.02 0.02 0.02',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
