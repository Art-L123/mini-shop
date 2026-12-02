import { cdnUrl } from '../api/api.js';
import QuantityStepper from './QuantityStepper.jsx';

export default function CartItem({ item, onQty, onRemove }) {
  return (
    <div className="card cart-item">
      <img src={cdnUrl(item.thumbnail)} alt={item.title} />
      <div style={{ flex: 1 }}>
        <b>{item.title}</b>
        <div className="muted">${item.price} × {item.qty} = <b>${(item.price * item.qty).toFixed(2)}</b></div>
      </div>
      <QuantityStepper value={item.qty} onChange={(q) => onQty(item.id, q)} />
      <button className="btn-danger" onClick={() => onRemove(item.id)}>Удалить</button>
    </div>
  );
}
