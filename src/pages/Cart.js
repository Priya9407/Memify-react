import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Navbar, TopStrip, Ticker, Footer, Toast, useToast, spawnEmoji } from './Shared';

const COUPONS = { 'MEME20': 20, 'MEMIFY10': 10, 'VIBE15': 15 };

const tickerItems = ['🛒 FREE SHIPPING ABOVE ₹999', '🎉 USE CODE MEME20 FOR 20% OFF', '🔥 LIMITED STOCK — ORDER NOW', '💛 COD AVAILABLE', '↩️ EASY 7-DAY RETURNS', '👕 EXPRESS DELIVERY AVAILABLE'];

const recItems = [
  { name: 'AURA ILLA PA',   price: 649, emoji: '✨' },
  { name: 'TIME ILLA BOSS', price: 599, emoji: '⏰' },
  { name: 'CURRENT MOOD',   price: 699, emoji: '😶' },
  { name: 'GIRL BOSS',      price: 699, emoji: '💅' },
  { name: 'SUDDEN SURPRISE',price: 749, emoji: '😱' },
];

export default function Cart({ nav, themeProps }) {
  const { cartItems, removeFromCart, updateQty, addToCart, clearCart } = useCart();
  const { toastRef, showToast } = useToast();

  const [couponCode, setCouponCode]     = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon]   = useState('');
  const [couponMsg, setCouponMsg]       = useState('');
  const [couponMsgType, setCouponMsgType]   = useState('');
  const [showModal, setShowModal]       = useState(false);
  const [orderId, setOrderId]           = useState('');

  // ── CALCULATIONS ──
  const subtotal   = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const totalQty   = cartItems.reduce((s, i) => s + i.qty, 0);
  const couponAmt  = Math.round((subtotal * couponDiscount) / 100);
  const afterCoupon = subtotal - couponAmt;
  const delivery   = afterCoupon >= 999 ? 0 : 79;
  const total      = afterCoupon + delivery;
  const savings    = couponAmt;

  function applyCoupon() {
    const code = couponCode.trim().toUpperCase();
    if (!code) { setCouponMsg('Enter a coupon code first.'); setCouponMsgType('error'); return; }
    if (COUPONS[code]) {
      setCouponDiscount(COUPONS[code]);
      setAppliedCoupon(code);
      setCouponMsg(`✅ ${code} applied — ${COUPONS[code]}% off!`);
      setCouponMsgType('success');
      showToast(`🎟️ Coupon ${code} applied!`);
    } else {
      setCouponDiscount(0); setAppliedCoupon('');
      setCouponMsg('❌ Invalid coupon code.'); setCouponMsgType('error');
    }
  }

  function placeOrder() {
    if (cartItems.length === 0) { showToast('🛒 Your cart is empty!'); return; }
    const id = '#MFY-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(id);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    clearCart();
    setCouponDiscount(0); setAppliedCoupon(''); setCouponCode(''); setCouponMsg('');
  }

  function handleRecAdd(item, e) {
    addToCart(item.name, item.price);
    showToast(`✅ ${item.name} added to cart!`);
    const rect = e.target.getBoundingClientRect();
    spawnEmoji(rect.left + rect.width / 2, rect.top);
  }

  return (
    <div>
      <TopStrip text="🔥 BUY 2 GET 1 FREE | FREE SHIPPING ABOVE ₹999 🔥 | USE CODE MEME20 FOR 20% OFF ✨" />
      <Navbar nav={nav} themeProps={themeProps} />
      <Ticker items={tickerItems} />

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => nav.setPage('home')}>← BACK TO HOME</button>

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1>YOUR CART 🛒</h1>
        <span className="item-count-tag">{totalQty} {totalQty === 1 ? 'ITEM' : 'ITEMS'}</span>
      </div>

      <div className="cart-layout">

        {/* LEFT: ITEMS */}
        <div>
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-emoji">🛒</div>
              <h2>YOUR CART IS EMPTY</h2>
              <p>Looks like you haven't added anything yet.<br />Go find your vibe!</p>
              <button className="shop-btn" onClick={() => nav.setPage('home')}>SHOP NOW 🔥</button>
            </div>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div className="cart-item" key={item.name}>
                  <div className="item-img-placeholder">👕</div>
                  <div className="item-info">
                    <span className="item-badge">MEMIFY</span>
                    <div className="item-name">{item.name}</div>
                    <div className="item-meta">Size: M &nbsp; Color: White</div>
                    <div>
                      <span className="item-price">₹{item.price}</span>
                    </div>
                  </div>
                  <div className="item-actions">
                    <div className="qty-control">
                      <button className="qty-btn" onClick={() => updateQty(item.name, -1)}>−</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.name, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => { removeFromCart(item.name); showToast(`🗑️ ${item.name} removed`); }}>
                      ✕ REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="order-summary">
          <div className="summary-title">ORDER SUMMARY</div>

          <div className="summary-row">
            <span className="label">Subtotal ({totalQty} items)</span>
            <span className="val">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          {couponDiscount > 0 && (
            <div className="summary-row">
              <span className="label">Coupon ({appliedCoupon})</span>
              <span className="val" style={{ color: 'var(--pink)' }}>− ₹{couponAmt.toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="summary-row">
            <span className="label">Delivery</span>
            <span className="val" style={{ color: delivery === 0 ? '#00c853' : 'inherit' }}>
              {delivery === 0 ? 'FREE' : `₹${delivery}`}
            </span>
          </div>

          {savings > 0 && (
            <div className="savings-tag">🎉 YOU'RE SAVING ₹{savings.toLocaleString('en-IN')}!</div>
          )}

          <div className="summary-row total">
            <span className="label">TOTAL</span>
            <span className="val">₹{total.toLocaleString('en-IN')}</span>
          </div>

          {/* COUPON */}
          <div className="coupon-section">
            <span className="coupon-label">🎟️ Coupon Code</span>
            <div className="coupon-row">
              <input
                className="coupon-input"
                type="text"
                placeholder="Enter code..."
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && applyCoupon()}
              />
              <button className="coupon-apply" onClick={applyCoupon}>APPLY</button>
            </div>
            {couponMsg && <div className={`coupon-msg ${couponMsgType}`}>{couponMsg}</div>}
          </div>

          <button className="checkout-btn" onClick={placeOrder}>PLACE ORDER 🚀</button>
          <div className="secure-note">🔒 Secure Payment &nbsp;|&nbsp; COD Available &nbsp;|&nbsp; Easy Returns</div>
        </div>
      </div>

      {/* RECOMMENDED */}
      <div style={{ padding: '0 clamp(16px, 5vw, 60px) clamp(40px, 7vw, 80px)' }}>
        <div className="rec-title">YOU MIGHT ALSO LIKE 👀</div>
        <div className="rec-grid">
          {recItems.map(item => (
            <div className="rec-card" key={item.name}>
              <div className="rec-card-img">{item.emoji}</div>
              <h3>{item.name}</h3>
              <div className="price">₹{item.price}</div>
              <button className="rec-add-btn" onClick={e => handleRecAdd(item, e)}>+ ADD TO CART</button>
            </div>
          ))}
        </div>
      </div>

      {/* ORDER SUCCESS MODAL */}
      {showModal && (
        <div className="modal-overlay show" onClick={e => { if (e.target.className.includes('modal-overlay')) closeModal(); }}>
          <div className="modal-box">
            <span className="modal-emoji">🎉</span>
            <div className="modal-title">ORDER PLACED!</div>
            <div className="modal-sub">Your meme shirts are on their way!</div>
            <div className="modal-order-id">{orderId}</div>
            <div className="modal-sub">Expected delivery: <strong>3–5 business days</strong></div>
            <button className="modal-close" onClick={closeModal}>CONTINUE SHOPPING 🔥</button>
          </div>
        </div>
      )}

      <Footer />
      <Toast toastRef={toastRef} />
    </div>
  );
}