import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FURNITURE_ITEMS } from '../data/furnitureData';
import { useCart } from '../context/CartContext';

export function HomePage() {
  const { addToCart } = useCart();

  return (
    <section>
      <div style={{ marginBottom: 24 }}>
        <h1>Мебель на заказ с 3D-проектированием</h1>
        <p>Собираем кухни, столы и системы хранения под точные размеры помещения.</p>
        <Link to="/catalog">
          <Button text="Перейти в каталог" variant="primary" />
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {FURNITURE_ITEMS.slice(0, 2).map((item) => (
          <div key={item.id}>
            <Card
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              price={item.priceLabel}
              onAction={() =>
                addToCart({ id: item.id, title: item.title, price: item.priceValue })
              }
            />
            <div style={{ marginTop: 8 }}>
              <Link to={`/product/${item.id}`}>Открыть карточку →</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}