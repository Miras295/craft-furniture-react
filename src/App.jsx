import { Container } from './components/Container';
import { Logo } from './components/Logo';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';

const FURNITURE_ITEMS = [
  {
    id: 'kitchen-almaty-loft',
    title: 'Кухня «Алматы Loft»',
    description: 'Проект под размер с 3D-визуализацией.',
    imageUrl: 'https://placehold.co/600x400?text=Kitchen+3D',
    priceValue: 1450000,
    priceLabel: '1 450 000 ₸',
  },
  {
    id: 'desk-craft-oak',
    title: 'Стол «Craft Oak»',
    description: 'Массив дуба и стальное основание.',
    imageUrl: 'https://placehold.co/600x400?text=Oak+Desk',
    priceValue: 320000,
    priceLabel: '320 000 ₸',
  },
];

function CraftFurnitureContent() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();
  const { cartItems, totalCount, totalPrice, addToCart, removeFromCart, clearCart } = useCart();

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: isDark ? '#141414' : '#ffffff',
        color: isDark ? '#f5f5f5' : '#141414',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <Container>
        <header
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 0',
          }}
        >
          <Logo src="https://placehold.co/36x36?text=CF" altText="Craft Furniture" />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <Button
              text={isDark ? 'Светлая тема' : 'Тёмная тема'}
              variant="outline"
              onClick={toggleTheme}
            />

            {isAuthenticated ? (
              <>
                <span>{user.name}</span>
                <Button text="Выйти" variant="outline" onClick={logout} />
              </>
            ) : (
              <Button
                text="Войти"
                variant="primary"
                onClick={() => login({ name: 'Мирас', role: 'Клиент' })}
              />
            )}

            <span>Корзина: {totalCount}</span>
          </div>
        </header>

        <main
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {FURNITURE_ITEMS.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              price={item.priceLabel}
              onAction={() =>
                addToCart({
                  id: item.id,
                  title: item.title,
                  price: item.priceValue,
                })
              }
            />
          ))}
        </main>

        <section style={{ marginTop: 24, padding: 16, border: '1px solid #888', borderRadius: 12 }}>
          <h3>Корзина Craft Furniture</h3>
          {cartItems.length === 0 ? (
            <p>Пока пусто — нажми «Подробнее», чтобы добавить позицию.</p>
          ) : (
            <>
              <ul>
                {cartItems.map((entry) => (
                  <li key={entry.id} style={{ marginBottom: 8 }}>
                    {entry.title} × {entry.quantity} —{' '}
                    {(entry.price * entry.quantity).toLocaleString('ru-RU')} ₸{' '}
                    <button type="button" onClick={() => removeFromCart(entry.id)}>
                      Удалить
                    </button>
                  </li>
                ))}
              </ul>
              <p>
                <strong>Итого: {totalPrice.toLocaleString('ru-RU')} ₸</strong>
              </p>
              <Button text="Очистить корзину" variant="outline" onClick={clearCart} />
            </>
          )}
        </section>
      </Container>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <CraftFurnitureContent />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
