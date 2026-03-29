import React, { useState } from 'react';
import { TopStrip, Ticker, Footer, Toast, useToast, spawnEmoji } from './Shared';

const tickerItems = ['😂 WEAR YOUR MEME', '🔥 CHILL GUY IS BACK', '💛 FREE SHIPPING ABOVE ₹999', '🎉 NEW DROPS EVERY WEEK', '👕 EXPRESS YOUR VIBE', '❤️ COUPLE COMBOS AVAILABLE'];

function getStrength(pass) {
  let s = 0;
  if (pass.length >= 8) s++;
  if (/[A-Z]/.test(pass)) s++;
  if (/[0-9]/.test(pass)) s++;
  if (/[^a-zA-Z0-9]/.test(pass)) s++;
  return [
    { w: '25%', c: '#ff007f', t: 'WEAK' },
    { w: '50%', c: '#ff6600', t: 'FAIR' },
    { w: '75%', c: '#ffd500', t: 'GOOD' },
    { w: '100%', c: '#00c853', t: 'STRONG 💪' },
  ][Math.max(s - 1, 0)];
}

export default function Login({ nav, themeProps }) {
  const { toastRef, showToast } = useToast();
  const [tab, setTab] = useState('login'); // 'login' or 'signup'

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass]   = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Signup fields
  const [signupName, setSignupName]       = useState('');
  const [signupEmail, setSignupEmail]     = useState('');
  const [signupPass, setSignupPass]       = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [showSignupPass, setShowSignupPass]       = useState(false);
  const [showConfirmPass, setShowConfirmPass]     = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);

  // Errors
  const [errors, setErrors] = useState({});

  function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim()); }

  function handleLogin(e) {
    const errs = {};
    if (!isValidEmail(loginEmail)) errs.loginEmail = 'Enter a valid email';
    if (loginPass.length < 6)     errs.loginPass  = 'Minimum 6 characters';
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      spawnEmoji(e.target.getBoundingClientRect().left + 100, e.target.getBoundingClientRect().top);
      showToast('✅ Welcome back to MEMIFY 🔥');
      setTimeout(() => nav.setPage('home'), 1500);
    }
  }

  function handleSignup(e) {
    const errs = {};
    if (signupName.trim().length < 2)    errs.signupName    = 'At least 2 characters';
    if (!isValidEmail(signupEmail))      errs.signupEmail   = 'Enter a valid email';
    if (signupPass.length < 6)           errs.signupPass    = 'Minimum 6 characters';
    if (signupConfirm !== signupPass || !signupConfirm) errs.signupConfirm = 'Passwords do not match';
    if (!termsChecked)                   errs.terms         = 'Please agree to the terms';
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      spawnEmoji(e.target.getBoundingClientRect().left + 100, e.target.getBoundingClientRect().top);
      showToast('🎉 Account created! Welcome to MEMIFY!');
      setTimeout(() => nav.setPage('home'), 1500);
    }
  }

  const strength = signupPass ? getStrength(signupPass) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <TopStrip text="🔥 BUY 2 GET 1 FREE | FREE SHIPPING ABOVE ₹999 | NEW DROPS EVERY WEEK 🎉" />

      {/* Simple login navbar */}
      <header className="navbar">
        <div className="logo" onClick={() => nav.setPage('home')}>MEMIFY</div>
        <div className="nav-right">
          {['default','summer','retro','pastel'].map(t => (
            <div key={t} className={`theme-dot${themeProps.theme === t ? ' active' : ''}`} data-t={t}
              onClick={() => themeProps.setTheme(t)} />
          ))}
        </div>
      </header>

      <Ticker items={tickerItems} />

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => nav.setPage('home')}>← BACK TO HOME</button>

      <div className="login-page-body">
        <div className="auth-card">
          <div className="card-brand">
            <h1>MEMIFY</h1>
            <p>Wear the meme. Be the vibe.</p>
          </div>

          {/* TABS */}
          <div className="tab-row">
            <button className={`tab${tab === 'login' ? ' active' : ''}`} onClick={() => { setTab('login'); setErrors({}); }}>LOGIN</button>
            <button className={`tab${tab === 'signup' ? ' active' : ''}`} onClick={() => { setTab('signup'); setErrors({}); }}>SIGN UP</button>
          </div>

          {/* ── LOGIN FORM ── */}
          {tab === 'login' && (
            <div>
              <div className="form-group">
                <span className="field-label">Email</span>
                <div className="input-wrap">
                  <input type="email" placeholder="you@email.com" value={loginEmail}
                    className={errors.loginEmail ? 'invalid' : loginEmail && isValidEmail(loginEmail) ? 'valid' : ''}
                    onChange={e => setLoginEmail(e.target.value)} />
                  <button className="input-icon" tabIndex={-1}>📧</button>
                </div>
                <span className="err-msg">{errors.loginEmail || ''}</span>
              </div>

              <div className="form-group">
                <span className="field-label">Password</span>
                <div className="input-wrap">
                  <input type={showLoginPass ? 'text' : 'password'} placeholder="Your password" value={loginPass}
                    className={errors.loginPass ? 'invalid' : loginPass.length >= 6 ? 'valid' : ''}
                    onChange={e => setLoginPass(e.target.value)} />
                  <button className="input-icon" tabIndex={-1} onClick={() => setShowLoginPass(s => !s)}>
                    {showLoginPass ? '🙈' : '👁️'}
                  </button>
                </div>
                <span className="err-msg">{errors.loginPass || ''}</span>
              </div>

              <div className="forgot"><a href="#">Forgot password?</a></div>

              <div className="divider"><span>OR</span></div>
              <div className="social-row">
                <button className="social-btn" onClick={() => showToast('🌐 Google login coming soon!')}>🌐 Google</button>
                <button className="social-btn" onClick={() => showToast('📘 Facebook login coming soon!')}>📘 Facebook</button>
              </div>

              <button className="submit-btn" onClick={handleLogin}>LOGIN 🚀</button>
            </div>
          )}

          {/* ── SIGNUP FORM ── */}
          {tab === 'signup' && (
            <div>
              <div className="form-group">
                <span className="field-label">Full Name</span>
                <div className="input-wrap">
                  <input type="text" placeholder="Your full name" maxLength={60} value={signupName}
                    className={errors.signupName ? 'invalid' : signupName.trim().length >= 2 ? 'valid' : ''}
                    onChange={e => setSignupName(e.target.value)} />
                  <button className="input-icon" tabIndex={-1}>👤</button>
                </div>
                <span className="err-msg">{errors.signupName || ''}</span>
              </div>

              <div className="form-group">
                <span className="field-label">Email</span>
                <div className="input-wrap">
                  <input type="email" placeholder="you@email.com" value={signupEmail}
                    className={errors.signupEmail ? 'invalid' : signupEmail && isValidEmail(signupEmail) ? 'valid' : ''}
                    onChange={e => setSignupEmail(e.target.value)} />
                  <button className="input-icon" tabIndex={-1}>📧</button>
                </div>
                <span className="err-msg">{errors.signupEmail || ''}</span>
              </div>

              <div className="form-group">
                <span className="field-label">Password</span>
                <div className="input-wrap">
                  <input type={showSignupPass ? 'text' : 'password'} placeholder="Create a strong password" value={signupPass}
                    className={errors.signupPass ? 'invalid' : signupPass.length >= 6 ? 'valid' : ''}
                    onChange={e => setSignupPass(e.target.value)} />
                  <button className="input-icon" tabIndex={-1} onClick={() => setShowSignupPass(s => !s)}>
                    {showSignupPass ? '🙈' : '👁️'}
                  </button>
                </div>
                <span className="err-msg">{errors.signupPass || ''}</span>
                {strength && signupPass && (
                  <div className="strength-wrap">
                    <div className="strength-bg">
                      <div className="strength-fill" style={{ width: strength.w, background: strength.c }} />
                    </div>
                    <div className="strength-text" style={{ color: strength.c }}>{strength.t}</div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <span className="field-label">Confirm Password</span>
                <div className="input-wrap">
                  <input type={showConfirmPass ? 'text' : 'password'} placeholder="Re-enter password" value={signupConfirm}
                    className={errors.signupConfirm ? 'invalid' : signupConfirm && signupConfirm === signupPass ? 'valid' : ''}
                    onChange={e => setSignupConfirm(e.target.value)} />
                  <button className="input-icon" tabIndex={-1} onClick={() => setShowConfirmPass(s => !s)}>
                    {showConfirmPass ? '🙈' : '👁️'}
                  </button>
                </div>
                <span className="err-msg">{errors.signupConfirm || ''}</span>
              </div>

              <div className="terms-row">
                <input type="checkbox" id="termsCheck" checked={termsChecked} onChange={e => setTermsChecked(e.target.checked)} />
                <label htmlFor="termsCheck">
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </label>
              </div>
              <span className="err-msg">{errors.terms || ''}</span>

              <div className="divider"><span>OR</span></div>
              <div className="social-row">
                <button className="social-btn" onClick={() => showToast('🌐 Google login coming soon!')}>🌐 Google</button>
                <button className="social-btn" onClick={() => showToast('📘 Facebook login coming soon!')}>📘 Facebook</button>
              </div>

              <button className="submit-btn" onClick={handleSignup}>CREATE ACCOUNT 🎉</button>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <Toast toastRef={toastRef} />
    </div>
  );
}