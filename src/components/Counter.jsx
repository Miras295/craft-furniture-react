import { Button } from './Button';

export function Counter({ count, onIncrement, onDecrement }) {
  console.log('Counter render');

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Button text="-" variant="outline" onClick={onDecrement} />
      <span>Счётчик: {count}</span>
      <Button text="+" variant="outline" onClick={onIncrement} />
    </div>
  );
}