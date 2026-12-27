import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { FURNITURE_ITEMS } from '../data/furnitureData';
import { useCart } from '../context/CartContext';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'default';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all' || value === 'default') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const filtered = FURNITURE_ITEMS.filter((item) =>
    category === 'all' ? true : item.category === category
  ).sort((a, b) => {
    if (sort === 'price-asc') return a.priceValue - b.priceValue;
    if (sort === 'price-desc') return b.priceValue - a.priceValue;
    return 0;
  });

  return (
    <section>
      <h2>Каталог Craft Furniture</h2>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
        <select value={category} onChange={(e) => updateParam('category', e.target.value)}>
          <option value="all">Все категории</option>
          <option value="kitchens">Кухни</option>
          <option value="tables">Столы</option>
          <option value="storage">Системы хранения</option>
        </select>

        <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
          <option value="default">Без сортировки</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p>По выбранным параметрам ничего не найдено.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {filtered.map((item) => (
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
                <Link to={`/product/${item.id}`}>Подробнее о модели</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}