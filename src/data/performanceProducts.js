const CATEGORIES = ['Кухни', 'Столы', 'Шкафы', 'Стулья', 'Офис'];

export const PERFORMANCE_PRODUCTS = Array.from({ length: 20 }, (_, index) => {
  const num = index + 1;
  const category = CATEGORIES[index % CATEGORIES.length];
  const price = 85000 + index * 65000;
  const rating = Number((3.8 + ((index * 3) % 12) / 10).toFixed(1));

  return {
    id: `cf-item-${num}`,
    name: `${category.slice(0, -1) || category} Craft #${num}`,
    category,
    price,
    rating,
  };
});