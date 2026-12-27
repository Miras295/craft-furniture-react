import { useMemo } from 'react';

function calculateHeavyIndex(products) {
  console.log('heavy calculation (useMemo)');
  let score = 0;
  for (let i = 0; i < products.length; i += 1) {
    for (let j = 0; j < 25000; j += 1) {
      score += (products[i].price + j) % 7;
    }
  }
  return score;
}

export function ProductStats({ products }) {
  const avgPrice = useMemo(() => {
    console.log('avgPrice calculation (useMemo)');
    if (products.length === 0) return 0;
    const sum = products.reduce((acc, item) => acc + item.price, 0);
    return Math.round(sum / products.length);
  }, [products]);

  const avgRating = useMemo(() => {
    console.log('avgRating calculation (useMemo)');
    if (products.length === 0) return 0;
    const sum = products.reduce((acc, item) => acc + item.rating, 0);
    return (sum / products.length).toFixed(2);
  }, [products]);

  const heavyIndex = useMemo(() => calculateHeavyIndex(products), [products]);

  return (
    <div className="cf-card" style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
        <span>Найдено: <strong>{products.length}</strong></span>
        <span>Средняя цена: <strong>{avgPrice.toLocaleString('ru-RU')} ₸</strong></span>
        <span>Средний рейтинг: <strong>{avgRating}</strong></span>
        <span>Индекс расчёта: <strong>{heavyIndex}</strong></span>
      </div>
    </div>
  );
}