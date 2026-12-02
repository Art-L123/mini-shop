import { NavLink } from 'react-router-dom';
import { useCart, cartCount } from '../store/cart.js';
import { useAuth } from '../store/auth.js';

export default function Navbar() {
  const items = useCart((s) => s.items);
  const user = useAuth((s) => s.user);
  const count = cartCount(items);

  return (
    <nav>
      <NavLink to="/">Каталог</NavLink>
      <NavLink to="/cart">
        Корзина{count > 0 ? ` (${count})` : ''}
      </NavLink>
      {user ? (
        <NavLink to="/profile">Профиль ({user.name})</NavLink>
      ) : (
        <NavLink to="/login">Войти</NavLink>
      )}
    </nav>
  );
}
