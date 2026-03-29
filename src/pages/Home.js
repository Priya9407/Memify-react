import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { Navbar, TopStrip, Ticker, Footer, Toast, useToast, spawnEmoji } from './Shared';

// ── PRODUCT DATA ──
const memeProducts = [
  { name: 'CHILL GUY', price: 699, origPrice: 999, badge: 'HOT', discount: '-30%', img: 'chill.png', emoji: '😎' },
  { name: 'TIME ILLA BOSS', price: 599, origPrice: 849, badge: 'CLASSIC', discount: '-29%', img: 'time.png', emoji: '⏰' },
  { name: 'AMMA MELA PROMISE', price: 649, origPrice: 899, badge: 'CULT FAV', discount: '-28%', img: 'amma.png', emoji: '🤝' },
];

const newArrivals = [
  { name: 'AMMA MELA PROMISE', price: 699, origPrice: 949, img: 'amma.png' },
  { name: 'AURA ILLA PA', price: 649, origPrice: 899, img: 'aura.png' },
  { name: 'CHILL GUY (VIJAY EDITION)', price: 599, origPrice: 749, img: 'chill.png' },
  { name: 'VALTHUKKAL VALTHUKKAL', price: 679, origPrice: 1049, img: 'val.png' },
  { name: 'OKAY BOOMER', price: 749, origPrice: 1049, img: 'boomer.png' },
  { name: 'CURRENT MOOD', price: 699, origPrice: 949, img: 'mood.png' },
];

const menProducts = [
  { name: 'SHHHH', price: 699, origPrice: 949, img: 'shh.png' },
  { name: 'CURRENT MOOD', price: 749, origPrice: 1049, img: 'mood.png' },
  { name: 'REALIZATION', price: 649, origPrice: 899, img: 'real.png' },
];

const womenProducts = [
  { name: 'GIRL BOSS', price: 699, origPrice: 949, img: 'nella.png' },
  { name: 'SUDDEN SURPRISE', price: 749, origPrice: 1049, img: 'sagar.png' },
  { name: 'AMMA MELA PROMISE', price: 649, origPrice: 899, img: 'amma.png' },
];

const stackItems = [
  { name: 'CHILL GUY', price: 699, badge: 'HOT', img: 'chill.png' },
  { name: 'TIME ILLA BOSS', price: 599, badge: 'CLASSIC', img: 'time.png' },
  { name: 'AMMA MELA PROMISE', price: 649, badge: 'CULT FAV', img: 'amma.png' },
  { name: 'AURA ILLA PA', price: 649, badge: 'NEW', img: 'aura.png' },
  { name: 'OKAY BOOMER', price: 749, badge: 'TRENDING', img: 'boomer.png' },
];

const tickerItems = ['😂 WEAR YOUR MEME', '🔥 CHILL GUY IS BACK', '💛 FREE SHIPPING ABOVE ₹999', '🎉 NEW DROPS EVERY WEEK', '👕 EXPRESS YOUR VIBE', '❤️ COUPLE COMBOS AVAILABLE'];

// ── PRODUCT CARD ──
function ProductCard({ item, nav }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e) {
    e.stopPropagation();
    addToCart(item.name, item.price);
    setAdded(true);
    const rect = e.target.getBoundingClientRect();
    spawnEmoji(rect.left + rect.width / 2, rect.top);
    setTimeout(() => setAdded(false), 1000);
  }

  function handleCardClick() {
    nav.setSelectedProduct(item);
    nav.setPage('product');
    window.scrollTo(0, 0);
  }

  return (
    <div className="card" onClick={handleCardClick}>
      {item.badge && <div className="badge">{item.badge}</div>}
      {item.discount && <div className="discount">{item.discount}</div>}
      <img src={item.img} alt={item.name} onError={e => { e.target.style.background = '#eee'; e.target.style.height = '200px'; }} />
      <h3>{item.name}</h3>
      <div className="price">₹{item.price} {item.origPrice && <span>₹{item.origPrice}</span>}</div>
      <button className={`card-add-btn${added ? ' added' : ''}`} onClick={handleAdd}>
        {added ? '✓' : '+'}
      </button>
    </div>
  );
}

// ── STACK SECTION ──
function StackSection({ addToCartFn }) {
  const [current, setCurrent] = useState(0);
  const total = stackItems.length;

  function advance(dir) {
    setCurrent(c => (c + dir + total) % total);
  }

  return (
    <section className="stack-section" id="featured">
      <h1>FEATURED DROPS 🃏</h1>
      <p>Swipe through our top picks — click the card or use the arrows!</p>
      <div className="stack-wrapper">
        {stackItems.map((item, i) => {
          const offset = (i - current + total) % total;
          let style = {};
          if (offset === 0)           style = { zIndex: total, transform: 'translateX(0) rotate(0deg) scale(1)', opacity: 1 };
          else if (offset === 1)      style = { zIndex: total - 1, transform: 'translateX(18px) rotate(3deg) scale(0.97)', opacity: 0.85 };
          else if (offset === 2)      style = { zIndex: total - 2, transform: 'translateX(34px) rotate(6deg) scale(0.94)', opacity: 0.65 };
          else if (offset === total - 1) style = { zIndex: 0, transform: 'translateX(-60px) rotate(-8deg) scale(0.88)', opacity: 0.3 };
          else                        style = { zIndex: 1, transform: 'translateX(48px) rotate(8deg) scale(0.90)', opacity: 0.4 };

          return (
            <div
              key={item.name}
              className={`stack-card${offset === 0 ? ' top-card' : ''}`}
              style={style}
              onClick={() => { addToCartFn(item.name, item.price); advance(1); }}
            >
              <div className="badge">{item.badge}</div>
              <img src={item.img} alt={item.name} onError={e => { e.target.style.background = '#eee'; e.target.style.height = '200px'; }} />
              <h3>{item.name}</h3>
              <div className="price">₹{item.price}</div>
            </div>
          );
        })}
      </div>
      <div className="stack-nav">
        <button className="stack-btn" onClick={() => advance(-1)}>←</button>
        <span className="stack-counter">{current + 1} / {total}</span>
        <button className="stack-btn" onClick={() => advance(1)}>→</button>
      </div>
    </section>
  );
}

// ── CUSTOMIZE CANVAS SECTION ──
function CustomizeSection({ addToCartFn, showToastFn }) {
  const canvasRef = useRef();
  const offscreenRef = useRef(document.createElement('canvas'));

  const [shirtColor, setShirtColor] = useState('#ffffff');
  const [shirtText, setShirtText]   = useState('');
  const [textColor, setTextColor]   = useState('#000000');
  const [selectedFont, setFont]     = useState('Anton');
  const [drawMode, setDrawMode]     = useState(false);
  const [brushColor, setBrushColor] = useState('#ff007f');
  const [brushSize, setBrushSize]   = useState(5);
  const [shirtSize, setShirtSize]   = useState('L');

  const drawing = useRef(false);
  const lastPos  = useRef({ x: 0, y: 0 });

  const presets = ['#ffffff', '#000000', '#ff007f', '#ffd500', '#7f00ff', '#00c6ff', '#ff6600', '#00cc66'];
  const fonts   = ['Anton', 'Georgia', 'Courier New', 'Permanent Marker'];

  function drawShirt(ctx, color, w, h) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#f0f0f0'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = color; ctx.strokeStyle = '#222'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w*0.30,h*0.06); ctx.lineTo(w*0.08,h*0.18);
    ctx.lineTo(w*0.04,h*0.40); ctx.lineTo(w*0.20,h*0.43);
    ctx.lineTo(w*0.22,h*0.26); ctx.lineTo(w*0.20,h*0.92);
    ctx.lineTo(w*0.80,h*0.92); ctx.lineTo(w*0.78,h*0.26);
    ctx.lineTo(w*0.80,h*0.43); ctx.lineTo(w*0.96,h*0.40);
    ctx.lineTo(w*0.92,h*0.18); ctx.lineTo(w*0.70,h*0.06);
    ctx.quadraticCurveTo(w*0.60,h*0.15,w*0.50,h*0.14);
    ctx.quadraticCurveTo(w*0.40,h*0.15,w*0.30,h*0.06);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function render() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx  = canvas.getContext('2d');
    const off  = offscreenRef.current;
    const w = canvas.width, h = canvas.height;
    drawShirt(ctx, shirtColor, w, h);
    ctx.drawImage(off, 0, 0);
    if (shirtText.trim()) {
      ctx.save();
      ctx.font = `${Math.round(w * 0.085)}px "${selectedFont}"`;
      ctx.fillStyle = textColor; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 4;
      ctx.fillText(shirtText.trim(), w / 2, h * 0.55, w * 0.60);
      ctx.restore();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = 420, h = 500;
    canvas.width  = w; canvas.height = h;
    offscreenRef.current.width  = w;
    offscreenRef.current.height = h;
    render();
  }, []);

  useEffect(() => { render(); }, [shirtColor, shirtText, textColor, selectedFont]);

  function getPos(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const src  = e.touches ? e.touches[0] : e;
    return {
      x: (src.clientX - rect.left) * (canvas.width  / rect.width),
      y: (src.clientY - rect.top)  * (canvas.height / rect.height),
    };
  }

  function onMouseDown(e) {
    if (!drawMode) return;
    drawing.current = true;
    const p = getPos(e); lastPos.current = p;
  }

  function onMouseMove(e) {
    if (!drawMode || !drawing.current) return;
    const p = getPos(e);
    const off = offscreenRef.current;
    const ctx = off.getContext('2d');
    ctx.beginPath(); ctx.moveTo(lastPos.current.x, lastPos.current.y); ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = brushColor; ctx.lineWidth = brushSize; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    lastPos.current = p;
    render();
  }

  function onReset() {
    const off = offscreenRef.current;
    off.getContext('2d').clearRect(0, 0, off.width, off.height);
    setShirtText(''); setShirtColor('#ffffff'); render();
  }

  function onDownload() {
    const link = document.createElement('a');
    link.download = 'my-memify-shirt.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  }

  function onAddToCart() {
    addToCartFn(`CUSTOM SHIRT (${shirtSize})`, 899);
    showToastFn(`🛒 Custom Shirt (${shirtSize}) added to cart!`);
  }

  return (
    <section className="customize-section section" id="customize">
      <h1>CUSTOMIZE YOUR SHIRT 🎨</h1>
      <p>Pick a colour, add your text, doodle on it — make it yours.</p>
      <div className="customize-layout">
        <div className="customize-controls">
          <div className="ctrl-inner-grid">
            <div className="ctrl-left">
              <label>👕 Shirt Colour</label>
              <input type="color" value={shirtColor} onChange={e => setShirtColor(e.target.value)} />
              <label>Quick Presets</label>
              <div className="color-presets">
                {presets.map(hex => (
                  <div key={hex} className={`color-dot${shirtColor === hex ? ' active' : ''}`}
                    style={{ background: hex, border: hex === '#ffffff' ? '3px solid #555' : `3px solid ${hex}` }}
                    onClick={() => setShirtColor(hex)} />
                ))}
              </div>
              <label>✍️ Your Text</label>
              <input className="text-input" type="text" value={shirtText} maxLength={30} placeholder="e.g. CHILL GUY" onChange={e => setShirtText(e.target.value)} />
              <label>Font Style</label>
              <div className="font-btns">
                {fonts.map(f => (
                  <button key={f} className={`font-btn${selectedFont === f ? ' active' : ''}`} onClick={() => setFont(f)} style={{ fontFamily: f }}>
                    {f === 'Anton' ? 'Anton' : f === 'Georgia' ? 'Serif' : f === 'Courier New' ? 'Mono' : 'Marker'}
                  </button>
                ))}
              </div>
            </div>
            <div className="ctrl-right">
              <label>Text Colour</label>
              <input type="color" value={textColor} onChange={e => setTextColor(e.target.value)} />
              <label>📐 Size</label>
              <select className="size-select" value={shirtSize} onChange={e => setShirtSize(e.target.value)}>
                {['S','M','L','XL','XXL'].map(s => <option key={s}>{s}</option>)}
              </select>
              <label>✏️ Draw</label>
              <div className="draw-controls">
                <button className={`draw-toggle${drawMode ? ' active' : ''}`} onClick={() => setDrawMode(d => !d)}>
                  {drawMode ? 'ON' : 'OFF'}
                </button>
                <input type="color" value={brushColor} onChange={e => setBrushColor(e.target.value)} style={{ width: 40, height: 32, border: '2px solid #333', cursor: 'pointer' }} />
              </div>
              <div className="draw-controls">
                <input type="range" className="brush-size" min="2" max="20" value={brushSize} onChange={e => setBrushSize(parseInt(e.target.value))} />
              </div>
              <div className="cust-btns-col">
                <button className="cust-btn btn-add" onClick={onAddToCart}>🛒 CART</button>
                <button className="cust-btn btn-dl" onClick={onDownload}>⬇️ SAVE</button>
                <button className="cust-btn btn-reset" onClick={onReset}>↺ RESET</button>
              </div>
            </div>
          </div>
        </div>
        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            id="shirtCanvas"
            style={{ cursor: drawMode ? 'crosshair' : 'default', width: '100%' }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={() => { drawing.current = false; }}
            onMouseLeave={() => { drawing.current = false; }}
          />
          <p className="canvas-hint">Enable Draw mode to doodle freely on the shirt!</p>
        </div>
      </div>
    </section>
  );
}

// ── HOME PAGE ──
export default function Home({ nav, themeProps }) {
  const { addToCart } = useCart();
  const { toastRef, showToast } = useToast();

  function handleAdd(name, price) {
    addToCart(name, price);
    showToast(`🛒 ${name} added to cart!`);
  }

  return (
    <div>
      <TopStrip text="🔥 BUY 2 GET 1 FREE | FREE SHIPPING ABOVE ₹999 🔥 | COUPLE COMBO AVAILABLE TILL FEB 14 ❤️" />
      <Navbar nav={nav} themeProps={themeProps} />

      {/* HERO */}
      <section className="hero">
        <button className="hero-btn" onClick={() => nav.setPage('cart')}>SHOP NOW 🔥</button>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div>🚚 FREE SHIPPING</div>
        <div>🔒 SECURE PAYMENTS</div>
        <div>↩️ EASY RETURNS</div>
        <div>💳 COD AVAILABLE</div>
      </section>

      <Ticker items={tickerItems} />

      {/* STACK */}
      <StackSection addToCartFn={handleAdd} />

      {/* MEME COLLECTION */}
      <section className="section" id="meme">
        <h1>MEME COLLECTION 💧</h1>
        <p>Wear your mood. Express your inner troll.</p>
        <div className="products1">
          {memeProducts.map(item => <ProductCard key={item.name} item={item} nav={nav} />)}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="section section-alt" id="new-arrivals">
        <h1>NEW ARRIVALS 🔥</h1>
        <div className="products">
          {newArrivals.map(item => <ProductCard key={item.name} item={item} nav={nav} />)}
        </div>
      </section>

      {/* MEN */}
      <section className="section" id="men">
        <h1>MEN'S COLLECTION 💪</h1>
        <div className="products1">
          {menProducts.map(item => <ProductCard key={item.name} item={item} nav={nav} />)}
        </div>
      </section>

      {/* WOMEN */}
      <section className="section section-alt" id="women">
        <h1>WOMEN'S COLLECTION 💅</h1>
        <div className="products1">
          {womenProducts.map(item => <ProductCard key={item.name} item={item} nav={nav} />)}
        </div>
      </section>

      {/* CUSTOMIZE */}
      <CustomizeSection addToCartFn={handleAdd} showToastFn={showToast} />

      <Footer />
      <Toast toastRef={toastRef} />
    </div>
  );
}