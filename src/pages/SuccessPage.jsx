import { Link, useLocation } from 'react-router-dom';
import { Button } from '../components/Button';

export function SuccessPage() {
  const location = useLocation();
  const address = location.state?.address;

  return (
    <section>
      <h2>Заявка оформлена</h2>
      <p>Менеджер Craft Furniture свяжется с вами для уточнения деталей{address ? ` (${address})` : ''}.</p>
      <Link to="/catalog">
        <Button text="Вернуться в каталог" variant="primary" />
      </Link>
    </section>
  );
}
