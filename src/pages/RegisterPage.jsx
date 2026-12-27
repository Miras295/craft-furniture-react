import { RegisterForm } from '../components/RegisterForm';

export function RegisterPage() {
  return (
    <section>
      <h2>Регистрация клиента Craft Furniture</h2>
      <p>Заполните анкету для создания личного профиля и заявок на мебель.</p>
      <RegisterForm />
    </section>
  );
}