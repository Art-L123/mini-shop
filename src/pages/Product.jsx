import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useShop.js';
import { useCart } from '../store/cart.js';
import { cdnUrl } from '../api/api.js';
import Spinner from '../components/Spinner.jsx';
import EmptyState from '../components/EmptyState.jsx';
import QuantityStepper from '../components/QuantityStepper.jsx';

export default function Product() {
  const { id } = useParams();
  const { data: product, isLoading, isError } = useProduct(id);
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (isError) return <EmptyState text="Товар не найден." />;
  if (isLoading) return <Spinner />;

  const addToCart = () => {
    for (let i = 0; i < qty; i += 1) add(product);
    setAdded(true);
  };

  return (
    <div className="card" style={{ maxWidth: 640 }}>
      <Link to="/">← Назад в каталог</Link>
      <h2>{product.title}</h2>
      <img src={cdnUrl(product.thumbnail)} alt={product.title} style={{ maxWidth: 320, borderRadius: 10 }} />
      <p>{product.description}</p>
      <p>
        Категория: {product.category} · Бренд: {product.brand ?? '—'} · Рейтинг: {product.rating} ·
        На складе: {product.stock} шт.
      </p>
      <p className="price" style={{ fontSize: 24 }}>${product.price}</p>

      <div>
        Количество: <QuantityStepper value={qty} onChange={(q) => setQty(Math.max(1, Math.min(99, q)))} />
      </div>
      <button className="btn-accent" onClick={addToCart}>Добавить в корзину</button>
      {added && <span className="muted" style={{ marginLeft: 10 }}>Добавлено ✓ (в <Link to="/cart">корзине</Link>)</span>}
    </div>
  );
}
