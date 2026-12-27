import { Link, NavLink, Outlet } from 'react-router-dom';
import { Container } from '../components/Container';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navStyle = ({ isActive }) => ({
  textDecoration: 'none',
  fontWeight: isActive ? 700 : 400,
  borderBottom: isActive ? '2px solid currentColor' : '2px solid transparent',
  paddingBottom: 2,
});

export function MainLayout() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();
  const { totalCount } = useCart();

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: isDark ? '#141414' : '#ffffff',
        color: isDark ? '#f5f5f5' : '#141414',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <header style={{ borderBottom: '1px solid #8883' }}>
        <Container>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 0',
            }}
          >
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Logo src="https://placehold.co/36x36?text=CF" altText="Craft Furniture" />
            </Link>

            <nav style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <NavLink to="/" end style={navStyle}>
                Главная
              </NavLink>
              <NavLink to="/catalog" style={navStyle}>
                Каталог
              </NavLink>
              <NavLink to="/about" style={navStyle}>
                О нас
              </NavLink>
              <NavLink to="/checkout" style={navStyle}>
                Оформление ({totalCount})
              </NavLink>
            </nav>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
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
            </div>
          </div>
        </Container>
      </header>

      <main style={{ flex: 1, padding: '24px 0' }}>
        <Container>
          <Outlet />
        </Container>
      </main>

      <footer style={{ borderTop: '1px solid #8883', padding: '16px 0' }}>
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <span>Craft Furniture — мебель на заказ в Алматы</span>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/catalog">Каталог</Link>
              <Link to="/about">Контакты</Link>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}