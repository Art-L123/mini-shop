import { Link } from 'react-router-dom';
import { cdnUrl } from '../api/api.js';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`}>
        <img src={cdnUrl(product.thumbnail)} alt={product.title} loading="lazy" />
      </Link>
      <div>
        <Link to={`/product/${product.id}`}><b>{product.title}</b></Link>
        <div className="muted">{product.category} · рейтинг {product.rating}</div>
        <div className="price">${product.price}</div>
      </div>
      <button className="btn-accent" onClick={() => onAdd(product)}>В корзину</button>
    </div>
  );
}
