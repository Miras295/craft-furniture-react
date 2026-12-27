import { Button } from './Button';

export function AsyncStateView({
  loading,
  error,
  isEmpty,
  emptyText = 'Пока ничего нет.',
  onRetry,
  children,
}) {
  if (loading) {
    return (
      <div className="cf-grid" aria-busy="true">
        <div className="cf-skeleton" />
        <div className="cf-skeleton" />
        <div className="cf-skeleton" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="cf-error" role="alert">
        <strong>Ошибка загрузки:</strong> {error}
        {onRetry && (
          <div style={{ marginTop: 10 }}>
            <Button text="Повторить" variant="outline" onClick={onRetry} />
          </div>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return <div className="cf-empty">{emptyText}</div>;
  }

  return children;
}