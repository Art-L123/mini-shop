import { useEffect, useRef, useState } from 'react';
import { useSupport } from '../store/support.js';

export default function SupportChat() {
  const isOpen = useSupport((s) => s.isOpen);
  const messages = useSupport((s) => s.messages);
  const open = useSupport((s) => s.open);
  const close = useSupport((s) => s.close);
  const send = useSupport((s) => s.send);

  const [text, setText] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const submit = (e) => {
    e.preventDefault();
    send(text);
    setText('');
  };

  return (
    <>
      {isOpen ? (
        <div className="chat-window">
          <div className="chat-header">
            <b>Поддержка «Techno»</b>
            <button className="chat-close" onClick={close}>✕</button>
          </div>

          <div className="chat-messages" ref={listRef}>
            {messages.length === 0 ? (
              <div className="muted chat-hint">
                Напишите нам — отвечаем в течение минуты 🙂
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className={`chat-msg ${m.author === 'user' ? 'msg-user' : 'msg-bot'}`}>
                  {m.text}
                </div>
              ))
            )}
          </div>

          <form className="chat-input" onSubmit={submit}>
            <input
              placeholder="Ваш вопрос..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="btn-accent">Отправить</button>
          </form>
        </div>
      ) : (
        <button className="chat-fab" onClick={open} title="Чат поддержки">
          💬
        </button>
      )}
    </>
  );
}
