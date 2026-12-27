import { memo } from 'react';
import { Button } from './Button';

export const ProductItem = memo(function ProductItem({ product, onAddToCart }) {
  console.log('ProductItem render', product.id);

  return (
    <article className="cf-card">
      <span className="cf-badge">{product.category}</span>
      <h4 style={{ margin: 0 }}>{product.name}</h4>
      <p style={{ margin: 0 }}>Цена: {product.price.toLocaleString('ru-RU')} ₸</p>
      <p style={{ margin: 0 }}>Рейтинг: {product.rating} / 5</p>
      <Button
        text="Добавить в корзину"
        variant="primary"
        onClick={() => onAddToCart(product)}
      />
    </article>
  );
});