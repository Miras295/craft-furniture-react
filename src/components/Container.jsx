export function Container({ children, maxWidth = '1120px' }) {
  return (
    <div style={{ maxWidth, margin: '0 auto', padding: '0 20px', width: '100%' }}>
      {children}
    </div>
  );
}