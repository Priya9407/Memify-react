import React, { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';

// ── THEME DOTS ──
export function ThemeDots({ themeProps }) {
  const { theme, setTheme } = themeProps;
  const themes = ['default', 'summer', 'retro', 'pastel'];
  return (
    <div className="theme-dots">
      {themes.map(t => (
        <div
          key={t}
          className={`theme-dot${theme === t ? ' active' : ''}`}
          data-t={t}
          title={t}
          onClick={() => setTheme(t)}
        />
      ))}
    </div>
  );
}

// ── TOP STRIP ──
export function TopStrip({ text }) {
  return <div className="top-strip">{text}</div>;
}

// ── TICKER ──
export function Ticker({ items }) {
  const doubled = [...items, ...items]; // doubles so it loops seamlessly
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, i) => <span key={i}>{item}</span>)}
      </div>
    </div>
  );
}

// ── FOOTER ──
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h1>MEMIFY</h1>
          <p>Wear the culture. Own the vibe.</p>
          <div style={{ display: 'flex', gap: 14, marginTop: 14, fontSize: 22 }}>
            <span>📸</span><span>🐦</span><span>▶️</span>
          </div>
        </div>
        <div>
          <h3>SHOP</h3>
          <a href="#">New Arrivals</a><a href="#">Men</a>
          <a href="#">Women</a><a href="#">Best Sellers</a>
        </div>
        <div>
          <h3>HELP</h3>
          <a href="#">Track Order</a><a href="#">Returns</a><a href="#">FAQs</a>
        </div>
        <div>
          <h3>CONTACT</h3>
          <p>Chennai, India</p>
          <p>+91 98765 43210</p>
          <p>hello@memify.in</p>
        </div>
      </div>
      <div className="footer-bottom">© 2026 MEMIFY. All Rights Reserved.</div>
    </footer>
  );
}

// ── TOAST ──
// Usage: showToast('message') — attach ref to a div
export function Toast({ toastRef }) {
  return <div className="toast" ref={toastRef}></div>;
}

export function useToast() {
  const toastRef = useRef();
  function showToast(msg) {
    const t = toastRef.current;
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2800);
  }
  return { toastRef, showToast };
}

// ── EMOJI SPAWN ──
export function spawnEmoji(x, y) {
  const emojis = ['😂', '🔥', '💛', '👕', '✨', '🎉', '💯', '🤣', '😎', '💜'];
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'emoji-float';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
      el.style.top  = (y + window.scrollY - 10) + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3100);
    }, i * 120);
  }
}

// ── NAVBAR ──
export function Navbar({ nav, themeProps }) {
  const { totalCount } = useCart();
  const { setPage } = nav;

  return (
    <header className="navbar">
      <div className="logo" onClick={() => setPage('home')}>MEMIFY</div>
      <nav className="nav-links">
        <a onClick={() => setPage('home')}>New Arrivals</a>
        <a onClick={() => setPage('home')}>Meme Collections</a>
        <a onClick={() => setPage('home')}>Men</a>
        <a onClick={() => setPage('home')}>Women</a>
        <a onClick={() => setPage('home')}>Customize</a>
      </nav>
      <div className="nav-right">
        <ThemeDots themeProps={themeProps} />
        <button className="cart-nav-btn" onClick={() => setPage('cart')}>
          🛒 CART <span className="cart-nav-badge">{totalCount}</span>
        </button>
        <button className="signup-btn" onClick={() => setPage('login')}>SIGN UP</button>
      </div>
    </header>
  );
}