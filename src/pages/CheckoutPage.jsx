import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';

export function CheckoutPage() {
  const { cartItems, totalPrice, removeFromCart, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    navigate('/success', { state: { address: address || 'Алматы' } });
  };

  return (
    <section>
      <h2>Оформление заказа</h2>

      {cartItems.length === 0 ? (
        <p>Корзина пуста — добавьте позицию из каталога.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((entry) => (
              <li key={entry.id} style={{ marginBottom: 8 }}>
                {entry.title} × {entry.quantity} — {(entry.price * entry.quantity).toLocaleString('ru-RU')} ₸{' '}
                <button type="button" onClick={() => removeFromCart(entry.id)}>
                  Удалить
                </button>
              </li>
            ))}
          </ul>
          <p><strong>Итого: {totalPrice.toLocaleString('ru-RU')} ₸</strong></p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
            <input
              type="text"
              placeholder="Адрес доставки или замера"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <Button text="Подтвердить заказ" variant="primary" />
          </form>
        </>
      )}
    </section>
  );
}
