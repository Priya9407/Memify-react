import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Navbar, TopStrip, Ticker, Footer, Toast, useToast, spawnEmoji } from './Shared';

const tickerItems = ['😂 WEAR YOUR MEME', '🔥 CHILL GUY IS BACK', '💛 FREE SHIPPING ABOVE ₹999', '🎉 NEW DROPS EVERY WEEK', '👕 EXPRESS YOUR VIBE', '❤️ COUPLE COMBOS AVAILABLE'];

// Extra details per product (description, tags, material etc.)
const productDetails = {
  'CHILL GUY':              { desc: 'The original Chill Guy meme — now on a shirt. Perfect for days when you simply do not care. Wear your unbothered energy everywhere.', material: '100% Cotton', fit: 'Oversized', tags: ['Meme', 'Viral', 'Unisex'], emoji: '😎' },
  'TIME ILLA BOSS':         { desc: '"Naan busy-aa iruken" — but make it fashion. For the ones who are always running late but never stressed about it.', material: '100% Cotton', fit: 'Regular', tags: ['Tamil Meme', 'Classic', 'Unisex'], emoji: '⏰' },
  'AMMA MELA PROMISE':      { desc: 'The most sacred oath in the universe — on a tee. When you make a promise on Amma, you MEAN it. Cult favourite, bestseller.', material: 'Cotton Blend', fit: 'Regular', tags: ['Tamil Meme', 'Cult Fav', 'Unisex'], emoji: '🤝' },
  'AURA ILLA PA':           { desc: 'No rizz. No aura. Full vibe. This one is for the honest ones who know exactly who they are — and own it completely.', material: '100% Cotton', fit: 'Oversized', tags: ['Gen-Z', 'Meme', 'Unisex'], emoji: '✨' },
  'VALTHUKKAL VALTHUKKAL':  { desc: 'Congratulations, again and again. Whether it is a birthday, a promotion, or just surviving Monday — this shirt says it all.', material: '100% Cotton', fit: 'Regular', tags: ['Tamil', 'Celebration', 'Unisex'], emoji: '🎉' },
  'OKAY BOOMER':            { desc: 'The two words that ended a thousand arguments. Wear the generation gap on your chest with zero regrets.', material: 'Cotton Blend', fit: 'Oversized', tags: ['Meme', 'Trending', 'Unisex'], emoji: '💀' },
  'CURRENT MOOD':           { desc: 'No explanation needed. The shirt says everything your face already shows. Perfect for Mondays, every day.', material: '100% Cotton', fit: 'Regular', tags: ['Relatable', 'Mood', 'Unisex'], emoji: '😶' },
  'SHHHH':                  { desc: 'Loud shirt, quiet message. Tell the world to pipe down without saying a single word.', material: '100% Cotton', fit: 'Oversized', tags: ['Men', 'Minimal', 'Statement'], emoji: '🤫' },
  'REALIZATION':            { desc: 'That moment when it all hits you at once. You know the face. Now wear it.', material: 'Cotton Blend', fit: 'Regular', tags: ['Men', 'Meme', 'Relatable'], emoji: '😳' },
  'GIRL BOSS':              { desc: 'Not just a shirt — a whole personality. For the ones who run the show, set the rules, and look great doing it.', material: '100% Cotton', fit: 'Fitted', tags: ['Women', 'Empowerment', 'Boss'], emoji: '💅' },
  'SUDDEN SURPRISE':        { desc: 'Life comes at you fast. This shirt is your reaction to all of it. The meme, the mood, the moment.', material: 'Cotton Blend', fit: 'Regular', tags: ['Women', 'Meme', 'Viral'], emoji: '😱' },
  'CHILL GUY (VIJAY EDITION)': { desc: 'The Chill Guy got a Vijay upgrade. For the ultimate fan who is also the most unbothered person in the room.', material: '100% Cotton', fit: 'Oversized', tags: ['Vijay', 'Fan Edition', 'Meme'], emoji: '😎' },
};

// All products pool for "related" suggestions
const allProducts = [
  { name: 'CHILL GUY', price: 699, origPrice: 999, badge: 'HOT', discount: '-30%', img: 'chill.png' },
  { name: 'TIME ILLA BOSS', price: 599, origPrice: 849, badge: 'CLASSIC', img: 'time.png' },
  { name: 'AMMA MELA PROMISE', price: 649, origPrice: 899, badge: 'CULT FAV', img: 'amma.png' },
  { name: 'AURA ILLA PA', price: 649, origPrice: 899, badge: 'NEW', img: 'aura.png' },
  { name: 'OKAY BOOMER', price: 749, origPrice: 1049, badge: 'TRENDING', img: 'boomer.png' },
  { name: 'CURRENT MOOD', price: 699, origPrice: 949, img: 'mood.png' },
  { name: 'GIRL BOSS', price: 699, origPrice: 949, img: 'nella.png' },
  { name: 'SUDDEN SURPRISE', price: 749, origPrice: 1049, img: 'sagar.png' },
];

export default function Product({ nav, themeProps }) {
  const product = nav.selectedProduct;
  const { addToCart } = useCart();
  const { toastRef, showToast } = useToast();
  const [selectedSize, setSelectedSize] = useState('L');
  const [added, setAdded] = useState(false);

  // If somehow no product is selected, go home
  if (!product) {
    nav.setPage('home');
    return null;
  }

  const details = productDetails[product.name] || {
    desc: 'A premium meme shirt from MEMIFY. Wear the vibe, own the culture.',
    material: '100% Cotton', fit: 'Regular', tags: ['Meme', 'Unisex'], emoji: '👕',
  };

  const savings = product.origPrice ? product.origPrice - product.price : 0;
  const discountPct = product.origPrice ? Math.round((savings / product.origPrice) * 100) : 0;

  // Related = other products except this one (up to 4)
  const related = allProducts.filter(p => p.name !== product.name).slice(0, 4);

  function handleAddToCart(e) {
    addToCart(`${product.name} (${selectedSize})`, product.price);
    setAdded(true);
    const rect = e.target.getBoundingClientRect();
    spawnEmoji(rect.left + rect.width / 2, rect.top);
    showToast(`🛒 ${product.name} (${selectedSize}) added to cart!`);
    setTimeout(() => setAdded(false), 1500);
  }

  function goToProduct(item) {
    nav.setSelectedProduct(item);
    window.scrollTo(0, 0);
  }

  return (
    <div>
      <TopStrip text="🔥 BUY 2 GET 1 FREE | FREE SHIPPING ABOVE ₹999 🔥 | NEW DROPS EVERY WEEK 🎉" />
      <Navbar nav={nav} themeProps={themeProps} />
      <Ticker items={tickerItems} />

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => nav.setPage('home')}>← BACK TO HOME</button>

      <div className="product-page">

        {/* MAIN PRODUCT LAYOUT */}
        <div className="product-layout">

          {/* LEFT: IMAGE */}
          <div className="product-img-box">
            {product.img ? (
              <img
                src={product.img}
                alt={product.name}
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="product-img-placeholder" style={{ display: product.img ? 'none' : 'flex' }}>
              {details.emoji}
            </div>
          </div>

          {/* RIGHT: INFO */}
          <div className="product-info">

            {/* BADGES */}
            <div className="product-badge-row">
              {product.badge && <span className="product-badge">{product.badge}</span>}
              {discountPct > 0 && <span className="product-discount-tag">-{discountPct}% OFF</span>}
              {details.tags.map(tag => (
                <span key={tag} style={{ background: 'var(--section-alt)', border: '2px solid var(--border)', fontSize: 10, fontWeight: 900, padding: '3px 10px', letterSpacing: 1 }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* NAME */}
            <div className="product-name">{product.name}</div>

            {/* PRICE */}
            <div className="product-price-row">
              <span className="product-price">₹{product.price}</span>
              {product.origPrice && <span className="product-orig-price">₹{product.origPrice}</span>}
              {savings > 0 && <span className="product-savings">SAVE ₹{savings}</span>}
            </div>

            {/* DESCRIPTION */}
            <p className="product-desc">{details.desc}</p>

            {/* SIZE SELECTOR */}
            <div>
              <span className="product-size-label">Select Size</span>
              <div className="size-btns">
                {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                  <button
                    key={s}
                    className={`size-btn${selectedSize === s ? ' active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* ADD TO CART */}
            <button className="product-add-btn" onClick={handleAddToCart}>
              {added ? '✓ ADDED TO CART!' : '🛒 ADD TO CART'}
            </button>

            {/* META INFO */}
            <div className="product-meta-list">
              <div className="product-meta-item">
                <span>Material</span>
                <span>{details.material}</span>
              </div>
              <div className="product-meta-item">
                <span>Fit</span>
                <span>{details.fit}</span>
              </div>
              <div className="product-meta-item">
                <span>Delivery</span>
                <span>{product.price >= 999 ? '🚚 Free Shipping' : '🚚 Free above ₹999'}</span>
              </div>
              <div className="product-meta-item">
                <span>Returns</span>
                <span>↩️ Easy 7-day returns</span>
              </div>
              <div className="product-meta-item">
                <span>Payment</span>
                <span>💳 COD + UPI + Cards</span>
              </div>
            </div>

          </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div className="related-section">
          <h2>YOU MIGHT ALSO LIKE 👀</h2>
          <div className="products">
            {related.map(item => (
              <div className="card" key={item.name} onClick={() => goToProduct(item)}>
                {item.badge && <div className="badge">{item.badge}</div>}
                <img src={item.img} alt={item.name} onError={e => { e.target.style.background = '#eee'; e.target.style.height = '160px'; }} />
                <h3>{item.name}</h3>
                <div className="price">
                  ₹{item.price}
                  {item.origPrice && <span>₹{item.origPrice}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
      <Toast toastRef={toastRef} />
    </div>
  );
}