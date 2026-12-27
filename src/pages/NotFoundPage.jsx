import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <section>
      <h2>404 — Страница не найдена</h2>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Link to="/">
        <Button text="На главную" variant="primary" />
      </Link>
    </section>
  );
}