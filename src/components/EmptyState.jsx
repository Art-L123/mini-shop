export default function EmptyState({ text, onRetry }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <p>{text}</p>
      {onRetry && <button onClick={onRetry}>Повторить</button>}
    </div>
  );
}
