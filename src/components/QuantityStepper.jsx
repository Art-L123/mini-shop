export default function QuantityStepper({ value, onChange }) {
  return (
    <span>
      <button onClick={() => onChange(value - 1)}>−</button>
      <b style={{ margin: '0 8px' }}>{value}</b>
      <button onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}
