import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const MILESTONES = [
  { hw: 'ДЗ №1–№4', title: 'Базовая архитектура и компоненты', route: '/' },
  { hw: 'ДЗ №5', title: 'Глобальное состояние (Theme, Auth, Cart Context)', route: '/catalog' },
  { hw: 'ДЗ №6', title: 'Многостраничный роутинг и ProtectedRoute', route: '/checkout' },
  { hw: 'ДЗ №7', title: 'Midterm: единые стили, localStorage и AsyncStateView', route: '/about' },
  { hw: 'ДЗ №8', title: 'Управляемая форма регистрации с валидацией', route: '/register' },
  { hw: 'ДЗ №9', title: 'Оптимизация: React.memo, useMemo, useCallback', route: '/performance' },
  { hw: 'ДЗ №10', title: 'Кастомный хук useFetch и AbortController', route: '/api-catalog' },
  { hw: 'ДЗ №11', title: 'ErrorBoundary и диагностика состояния', route: '/resilience' },
  { hw: 'ДЗ №12', title: 'Порталы (createPortal), useRef и 3D-конфигуратор', route: '/configurator' },
  { hw: 'ДЗ №13', title: 'Code-splitting (React.lazy + Suspense) и финальный релиз', route: '/summary' },
];

export function SummaryPage() {
  const { totalCount, totalPrice } = useCart();
  const { theme } = useTheme();
  const { isAuthenticated, user } = useAuth();

  return (
    <section>
      <h2>Финальный релиз Craft Furniture (ДЗ №13)</h2>
      <p>
        Веб-приложение мастерской мебели на заказ в Алматы, объединяющее все этапы
        разработки на React.
      </p>

      <div className="cf-card" style={{ marginBottom: 20 }}>
        <h3 style={{ margin: 0 }}>Текущая сессия</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
          <span>Активная тема: <strong>{theme}</strong></span>
          <span>Пользователь: <strong>{isAuthenticated ? user.name : 'Гость'}</strong></span>
          <span>Товаров в корзине: <strong>{totalCount}</strong></span>
          <span>Сумма: <strong>{totalPrice.toLocaleString('ru-RU')} ₸</strong></span>
        </div>
      </div>

      <div className="cf-grid">
        {MILESTONES.map((item) => (
          <article key={item.hw} className="cf-card">
            <span className="cf-badge">{item.hw}</span>
            <h4 style={{ margin: 0 }}>{item.title}</h4>
            <Link to={item.route} style={{ marginTop: 'auto', fontWeight: 600 }}>
              Открыть раздел →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}