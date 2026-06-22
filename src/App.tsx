import { useState } from 'react';
import ARViewer from './components/ARViewer';
import ProductCatalog from './components/ProductCatalog';
import type { Product } from './data/products';
import { publicUrl } from './utils/publicUrl';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  if (selectedProduct) {
    return (
      <main className="app">
        <ARViewer
          key={selectedProduct.id}
          modelSrc={publicUrl(selectedProduct.modelSrc)}
          iosSrc={publicUrl(selectedProduct.iosSrc)}
          posterSrc={publicUrl(selectedProduct.posterSrc)}
          productName={selectedProduct.name}
          scale={selectedProduct.scale}
          onBack={() => setSelectedProduct(null)}
        />
      </main>
    );
  }

  return (
    <main className="app">
      <ProductCatalog onSelect={setSelectedProduct} />
    </main>
  );
}
