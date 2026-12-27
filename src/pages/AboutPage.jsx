import { useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';

export function AboutPage() {
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const needAuth = Boolean(location.state?.needAuth);

  return (
    <section>
      <h2>О мастерской Craft Furniture</h2>
      <p>Изготавливаем корпусную мебель и изделия из массива под индивидуальные размеры в Алматы.</p>

      {needAuth && !isAuthenticated && (
        <div style={{ padding: 12, border: '1px solid #d97706', borderRadius: 8, marginBottom: 16 }}>
          Для перехода к оформлению заказа нужно войти в аккаунт.
          <div style={{ marginTop: 8 }}>
            <Button
              text="Войти как Мирас"
              variant="primary"
              onClick={() => login({ name: 'Мирас', role: 'Клиент' })}
            />
          </div>
        </div>
      )}
    </section>
  );
}