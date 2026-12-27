import { useRef, useState } from 'react';
import { Button } from '../components/Button';
import { ModalPortal } from '../components/ModalPortal';
import { useCart } from '../context/CartContext';

const MATERIALS = [
  { id: 'oak', label: 'Массив дуба', price: 185000 },
  { id: 'walnut', label: 'Американский орех', price: 235000 },
  { id: 'mdf', label: 'МДФ эмаль матовая', price: 145000 },
];

export function ConfiguratorPage() {
  const { addToCart } = useCart();
  const titleInputRef = useRef(null);

  const [itemTitle, setItemTitle] = useState('Обеденный стол Loft');
  const [materialId, setMaterialId] = useState('oak');
  const [widthCm, setWidthCm] = useState(180);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  const selectedMaterial = MATERIALS.find((m) => m.id === materialId) || MATERIALS[0];
  const finalPrice = Math.round(selectedMaterial.price * (Number(widthCm || 120) / 150));

  const handleConfirmAdd = () => {
    addToCart({
      id: `custom-${materialId}-${widthCm}-${itemTitle.trim().toLowerCase()}`,
      title: `${itemTitle.trim() || 'Индивидуальный проект'} (${selectedMaterial.label}, ${widthCm} см)`,
      price: finalPrice,
    });
    setIsPreviewOpen(false);
    setAddedNotice(true);
  };

  return (
    <section style={{ maxWidth: 620 }}>
      <h2>3D-конфигуратор и портал (ДЗ №12)</h2>
      <p>
        Соберите модель по размерам и материалу — предпросмотр откроется через{' '}
        <code>createPortal</code>.
      </p>

      <div className="cf-card">
        <div>
          <label htmlFor="cfg-title">Название изделия</label>
          <input
            ref={titleInputRef}
            id="cfg-title"
            type="text"
            value={itemTitle}
            onChange={(e) => {
              setItemTitle(e.target.value);
              setAddedNotice(false);
            }}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
        </div>

        <div>
          <label htmlFor="cfg-material">Материал</label>
          <select
            id="cfg-material"
            value={materialId}
            onChange={(e) => {
              setMaterialId(e.target.value);
              setAddedNotice(false);
            }}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          >
            {MATERIALS.map((mat) => (
              <option key={mat.id} value={mat.id}>
                {mat.label} — база {mat.price.toLocaleString('ru-RU')} ₸
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cfg-width">Ширина (см): {widthCm} см</label>
          <input
            id="cfg-width"
            type="range"
            min={90}
            max={280}
            step={10}
            value={widthCm}
            onChange={(e) => {
              setWidthCm(Number(e.target.value));
              setAddedNotice(false);
            }}
            style={{ width: '100%', marginTop: 6 }}
          />
        </div>

        <p style={{ margin: 0 }}>
          Предварительная стоимость: <strong>{finalPrice.toLocaleString('ru-RU')} ₸</strong>
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Button
            text="Открыть предпросмотр (Portal)"
            variant="primary"
            onClick={() => setIsPreviewOpen(true)}
          />
          <Button
            text="Фокус на название (useRef)"
            variant="outline"
            onClick={() => titleInputRef.current?.focus()}
          />
        </div>
      </div>

      {addedNotice && (
        <p style={{ color: '#16a34a', marginTop: 12 }}>
          Индивидуальный проект добавлен в корзину!
        </p>
      )}

      <ModalPortal
        isOpen={isPreviewOpen}
        title="Спецификация изделия Craft Furniture"
        onClose={() => setIsPreviewOpen(false)}
      >
        <p>
          <strong>Изделие:</strong> {itemTitle.trim() || 'Индивидуальный проект'}
        </p>
        <p>
          <strong>Материал:</strong> {selectedMaterial.label}
        </p>
        <p>
          <strong>Ширина:</strong> {widthCm} см
        </p>
        <p>
          <strong>Итоговая цена:</strong> {finalPrice.toLocaleString('ru-RU')} ₸
        </p>
        <Button text="Добавить проект в корзину" variant="primary" onClick={handleConfirmAdd} />
      </ModalPortal>
    </section>
  );
}