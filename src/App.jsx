import { Container } from './components/Container';
import { Logo } from './components/Logo';
import { Button } from './components/Button';
import { Card } from './components/Card';

export default function App() {
  return (
    <Container>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
        <Logo
          src="https://placehold.co/36x36?text=CF"
          altText="Craft Furniture"
        />
        <Button
          text="Заявка на замер"
          variant="outline"
          onClick={() => alert('Заявка отправлена')}
        />
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        <Card
          title="Кухня «Алматы Loft»"
          description="Проект под размер с 3D-визуализацией."
          imageUrl="https://placehold.co/600x400?text=Kitchen+3D"
          price="1 450 000 ₸"
          onAction={() => alert('Выбрана кухня')}
        />
        <Card
          title="Стол «Craft Oak»"
          description="Массив дуба и стальное основание."
          imageUrl="https://placehold.co/600x400?text=Oak+Desk"
          price="320 000 ₸"
          onAction={() => alert('Выбран стол')}
        />
      </main>
    </Container>
  );
}
