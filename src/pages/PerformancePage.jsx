import { useCallback, useMemo, useState } from 'react';
import { PERFORMANCE_PRODUCTS } from '../data/performanceProducts';
import { Search } from '../components/Search';
import { Counter } from '../components/Counter';
import { ProductStats } from '../components/ProductStats';
import { ProductList } from '../components/ProductList';
import { useCart } from '../context/CartContext';

export function PerformancePage() {
  const { addToCart, totalCount } = useCart();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [counter, setCounter] = useState(0);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return PERFORMANCE_PRODUCTS.filter((item) => {
      const matchesQuery = normalized ? item.name.toLowerCase().includes(normalized) : true;
      const matchesCategory = category === 'all' ? true : item.category === category;
      return matchesQuery && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return 0;
    });
  }, [query, category, sortBy]);

  const handleAddToCart = useCallback(
    (product) => {
      addToCart({
        id: product.id,
        title: product.name,
        price: product.price,
      });
    },
    [addToCart]
  );

  return (
    <section>
      <h2>Каталог и оптимизация (ДЗ №9)</h2>
      <p>В корзине сейчас товаров: <strong>{totalCount}</strong></p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <Search value={query} onChange={setQuery} />

        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8 }}>
          <option value="all">Все категории</option>
          <option value="Кухни">Кухни</option>
          <option value="Столы">Столы</option>
          <option value="Шкафы">Шкафы</option>
          <option value="Стулья">Стулья</option>
          <option value="Офис">Офис</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: 8 }}>
          <option value="default">Без сортировки</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="rating-desc">По рейтингу</option>
        </select>

        <Counter
          count={counter}
          onIncrement={() => setCounter((prev) => prev + 1)}
          onDecrement={() => setCounter((prev) => prev - 1)}
        />
      </div>

      <ProductStats products={filteredProducts} />
      <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
    </section>
  );
}