import { create } from 'zustand';

let nextId = 1;

export const useSupport = create((set) => ({
  isOpen: false,
  messages: [],

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),

  send: (text) => {
    const clean = text.trim();
    if (!clean) return;

    set((s) => ({
      messages: [...s.messages, { id: nextId++, author: 'user', text: clean }],
    }));

    setTimeout(() => {
      set((s) => ({
        messages: [
          ...s.messages,
          { id: nextId++, author: 'bot', text: botReply(clean) },
        ],
      }));
    }, 800);
  },
}));

function botReply(text) {
  const t = text.toLowerCase();
  if (t.includes('привет') || t.includes('здравств')) {
    return 'Здравствуйте! Я виртуальный помощник магазина «Techno». Чем могу помочь?';
  }
  if (t.includes('заказ') || t.includes('оформ')) {
    return 'Оформить заказ можно в корзине: заполните форму, и вы получите номер заказа. Оплата — при получении (демо-режим).';
  }
  if (t.includes('доставк') || t.includes('когда привез')) {
    return 'Доставка — 2–5 рабочих дней. В демо-режиме заказы никуда не отправляются 🙂';
  }
  if (t.includes('возврат') || t.includes('вернуть')) {
    return 'Возврат товара — в течение 7 дней. Просто напишите нам номер заказа.';
  }
  if (t.includes('корзин')) {
    return 'Корзина хранится в вашем браузере: товары не пропадут даже после перезагрузки страницы.';
  }
  if (t.includes('спасибо') || t.includes('благодар')) {
    return 'Всегда рад помочь! Если что-то ещё понадобится — пишите.';
  }
  return 'Принял ваше сообщение! Я демо-ассистент, поэтому отвечаю заготовками. Уточните вопрос: доставка, заказ, возврат или корзина.';
}
