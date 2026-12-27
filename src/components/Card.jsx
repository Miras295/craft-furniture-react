import { Button } from './Button';

export function Card({ title, description, imageUrl, price, onAction }) {
  return (
    <article style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
      <img
        src={imageUrl}
        alt={title}
        style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8 }}
      />
      <h3>{title}</h3>
      <p>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{price}</strong>
        <Button text="Подробнее" variant="primary" onClick={onAction} />
      </div>
    </article>
  );
}