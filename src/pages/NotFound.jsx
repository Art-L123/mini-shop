import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h2>404 — страница не найдена</h2>
      <p>Такого адреса нет. Зато есть каталог 😉</p>
      <Link to="/">Вернуться в каталог</Link>
    </div>
  );
}
