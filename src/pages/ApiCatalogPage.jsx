import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { AsyncStateView } from '../components/AsyncStateView';
import { Button } from '../components/Button';
import { PERFORMANCE_PRODUCTS } from '../data/performanceProducts';
import { useCart } from '../context/CartContext';

const API_URL = 'https://dummyjson.com/products/category/furniture?limit=12';

export function ApiCatalogPage() {
  const { addToCart } = useCart();
  const [simulateError, setSimulateError] = useState(false);

  const fallbackFurniture = useMemo(
    () =>
      PERFORMANCE_PRODUCTS.slice(0, 8).map((item) => ({
        id: item.id,
        title: item.name,
        category: item.category,
        price: item.price,
      })),
    []
  );

  const activeUrl = simulateError
    ? 'https://dummyjson.com/products/category/invalid-endpoint-404'
    : API_URL;

  const { data, loading, error, refetch } = useFetch(activeUrl, fallbackFurniture);

  const items = useMemo(() => {
    if (!Array.isArray(data)) return fallbackFurniture;
    return data.map((entry, idx) => ({
      id: entry.id ?? `api-${idx}`,
      title: entry.title ?? entry.name ?? 'Модель Craft',
      category: entry.category ?? 'Мебель',
      price: Number(entry.price ?? 95000),
    }));
  }, [data, fallbackFurniture]);

  return (
    <section>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Каталог по API (ДЗ №10)</h2>
          <p style={{ margin: '4px 0 0' }}>
            Данные через кастомный хук <code>useFetch</code> с отменой запроса и повтором.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button text="Обновить" variant="outline" onClick={refetch} />
          <Button
            text={simulateError ? 'Вернуть рабочий API' : 'Тест ошибки 404'}
            variant="outline"
            onClick={() => setSimulateError((prev) => !prev)}
          />
        </div>
      </div>

      <AsyncStateView
        loading={loading}
        error={error}
        isEmpty={items.length === 0}
        emptyText="Список API пока пуст."
        onRetry={() => {
          setSimulateError(false);
          refetch();
        }}
      >
        <div className="cf-grid">
          {items.map((item) => (
            <article key={item.id} className="cf-card">
              <span className="cf-badge">{item.category}</span>
              <h4 style={{ margin: 0 }}>{item.title}</h4>
              <p style={{ margin: 0 }}>Цена: {item.price.toLocaleString('ru-RU')} ₸</p>
              <Button
                text="В корзину"
                variant="primary"
                onClick={() =>
                  addToCart({
                    id: item.id,
                    title: item.title,
                    price: item.price,
                  })
                }
              />
            </article>
          ))}
        </div>
      </AsyncStateView>
    </section>
  );
}