import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart, cartTotal } from '../store/cart.js';
import CartItem from '../components/CartItem.jsx';
import TotalBar from '../components/TotalBar.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Cart() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState(null);

  const total = cartTotal(items);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Введите имя (минимум 2 символа)';
    if (!/^\d{10,12}$/.test(form.phone.replace(/\D/g, ''))) errs.phone = 'Введите телефон (10–12 цифр)';
    if (form.address.trim().length < 5) errs.address = 'Введите адрес (минимум 5 символов)';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setOrderNumber(Math.floor(100000 + Math.random() * 900000));
    clear();
  };

  if (orderNumber !== null) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Заказ оформлен! 🎉</h2>
        <p>Номер заказа: <b>№{orderNumber}</b></p>
        <p className="muted">Данные получены, спасибо за покупку в «Techno».</p>
        <Link to="/">Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Корзина</h2>

      {items.length === 0 ? (
        <EmptyState text="Корзина пуста. Загляните в каталог!" />
      ) : (
        <>
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQty={setQty}
              onRemove={remove}
            />
          ))}

          <TotalBar total={total} />

          <form onSubmit={submit} className="card" style={{ maxWidth: 420, marginTop: 15 }}>
            <h3>Оформление заказа</h3>
            <p>
              Имя:<br />
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <span style={{ color: '#f87171' }}> {errors.name}</span>}
            </p>
            <p>
              Телефон:<br />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="79991234567" />
              {errors.phone && <span style={{ color: '#f87171' }}> {errors.phone}</span>}
            </p>
            <p>
              Адрес доставки:<br />
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              {errors.address && <span style={{ color: '#f87171' }}> {errors.address}</span>}
            </p>
            <button type="submit" className="btn-accent">Подтвердить заказ</button>
          </form>
        </>
      )}
    </div>
  );
}
