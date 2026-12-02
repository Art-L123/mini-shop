import { Link } from 'react-router-dom';
import { useAuth } from '../store/auth.js';
import { useCart, cartCount } from '../store/cart.js';

export default function Profile() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const items = useCart((s) => s.items);

  if (!user) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Вы не вошли</h2>
        <p>Войдите, чтобы увидеть профиль.</p>
        <Link to="/login">Перейти ко входу</Link>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: 480 }}>
      <h2>Профиль</h2>
      <p>Имя: <b>{user.name}</b></p>
      <p>Email: <b>{user.email}</b></p>
      <p className="muted">Товаров в корзине: {cartCount(items)}</p>
      <button className="btn-danger" onClick={logout}>Выйти</button>
    </div>
  );
}
