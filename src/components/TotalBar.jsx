export default function TotalBar({ total }) {
  return (
    <div className="stats">
      <span className="stat-chip">Итого: <b>${total.toFixed(2)}</b></span>
    </div>
  );
}
