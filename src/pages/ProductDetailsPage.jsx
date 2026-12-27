import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { FURNITURE_ITEMS } from '../data/furnitureData';
import { useCart } from '../context/CartContext';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = FURNITURE_ITEMS.find((item) => item.id === id);

  if (!product) {
    return (
      <div>
        <h2>Модель не найдена</h2>
        <Button text="Назад" variant="outline" onClick={() => navigate(-1)} />
      </div>
    );
  }

  return (
    <section>
      <Button text="← Назад" variant="outline" onClick={() => navigate(-1)} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 16 }}>
        <img
          src={product.imageUrl}
          alt={product.title}
          style={{ width: '100%', borderRadius: 12, objectFit: 'cover' }}
        />
        <div>
          <p>{product.categoryLabel}</p>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p><strong>{product.priceLabel}</strong></p>
          <Button
            text="Добавить в корзину"
            variant="primary"
            onClick={() =>
              addToCart({ id: product.id, title: product.title, price: product.priceValue })
            }
          />
        </div>
      </div>
    </section>
  );
}