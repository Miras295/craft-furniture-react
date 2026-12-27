import { ProductItem } from './ProductItem';

export function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <div className="cf-empty">Товары не найдены.</div>;
  }

  return (
    <div className="cf-grid">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}