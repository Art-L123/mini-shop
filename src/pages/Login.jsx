import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../store/auth.js';

export default function Login() {
  const login = useAuth((s) => s.login);
  const user = useAuth((s) => s.user);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  if (user) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Вы уже вошли как {user.name}</h2>
        <Link to="/profile">Открыть профиль</Link>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Введите имя (минимум 2 символа)';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Введите корректный email';
    if (form.password.length < 4) errs.password = 'Пароль минимум 4 символа';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    login(form);
    navigate('/profile');
  };

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h2>Вход в аккаунт</h2>
      <p className="muted">Демо-режим: подойдёт любой email и пароль — данные сохранятся в браузере.</p>
      <form onSubmit={submit}>
        <p>
          Имя:<br />
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          {errors.name && <span style={{ color: '#f87171' }}> {errors.name}</span>}
        </p>
        <p>
          Email:<br />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
          {errors.email && <span style={{ color: '#f87171' }}> {errors.email}</span>}
        </p>
        <p>
          Пароль:<br />
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {errors.password && <span style={{ color: '#f87171' }}> {errors.password}</span>}
        </p>
        <button type="submit" className="btn-accent">Войти</button>
      </form>
    </div>
  );
}
