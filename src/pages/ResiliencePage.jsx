import { useState } from 'react';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

function CrashBox() {
  const [explode, setExplode] = useState(false);

  if (explode) {
    throw new Error('Тестовый сбой рендера для проверки ErrorBoundary (ДЗ №11)');
  }

  return (
    <Button
      text="Вызвать тестовую ошибку"
      variant="outline"
      onClick={() => setExplode(true)}
    />
  );
}

export function ResiliencePage() {
  const { cartItems, totalCount, totalPrice, clearCart } = useCart();
  const { theme } = useTheme();
  const { isAuthenticated, user } = useAuth();

  return (
    <section>
      <h2>Надёжность и диагностика (ДЗ №11)</h2>
      <p>Проверка ErrorBoundary, состояния провайдеров и управления корзиной.</p>

      <div className="cf-card" style={{ marginBottom: 16 }}>
        <p style={{ margin: 0 }}>Тема: <strong>{theme}</strong></p>
        <p style={{ margin: 0 }}>
          Пользователь: <strong>{isAuthenticated ? user.name : 'Гость'}</strong>
        </p>
        <p style={{ margin: 0 }}>
          Позиций в корзине: <strong>{cartItems.length}</strong> (всего шт.: <strong>{totalCount}</strong>)
        </p>
        <p style={{ margin: 0 }}>
          Сумма корзины: <strong>{totalPrice.toLocaleString('ru-RU')} ₸</strong>
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
          <CrashBox />
          <Button text="Очистить корзину" variant="outline" onClick={clearCart} />
        </div>
      </div>
    </section>
  );
}