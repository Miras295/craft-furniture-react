export function Search({ value, onChange, placeholder = 'Поиск по названию...' }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ padding: 8, minWidth: 220 }}
    />
  );
}