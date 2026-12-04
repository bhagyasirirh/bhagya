import React, { useState } from 'react';
import { Sprout, Languages, User, Lock, Eye, EyeOff, LogIn, UserPlus, LogOut, Phone } from 'lucide-react';
import './login.css';

/* Language names are the same keys used by the existing app (src/main.jsx) */
const LANGS = [
  ['English', 'English'], ['ಕನ್ನಡ', 'Kannada'], ['हिन्दी', 'Hindi'],
  ['తెలుగు', 'Telugu'], ['தமிழ்', 'Tamil'], ['മലയാളം', 'Malayalam'],
  ['मराठी', 'Marathi'], ['বাংলা', 'Bengali'], ['ગુજરાતી', 'Gujarati'],
  ['ਪੰਜਾਬੀ', 'Punjabi'], ['ଓଡ଼ିଆ', 'Odia'], ['অসমীয়া', 'Assamese']
];

const L = {
  English: { tag: 'FARMER FRIENDLY SOIL CARE', lang: 'Select language', login: 'Login', register: 'Create account', name: 'Full name', mobile: 'Mobile number / User ID', pass: 'Password', pass2: 'Confirm password', btnLogin: 'Login', btnReg: 'Register', noAcc: "Don't have an account?", haveAcc: 'Already registered?', logout: 'Logout', hello: 'Welcome', eFill: 'Please fill all fields.', eBad: 'Incorrect User ID or password.', eExists: 'This User ID is already registered.', eMatch: 'Passwords do not match.', eShort: 'Password must be at least 6 characters.', eId: 'User ID must be at least 3 characters.', note: 'Login details are saved on this device only.' },
  'ಕನ್ನಡ': { tag: 'ರೈತ ಸ್ನೇಹಿ ಮಣ್ಣಿನ ಆರೈಕೆ', lang: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ', login: 'ಲಾಗಿನ್', register: 'ಖಾತೆ ತೆರೆಯಿರಿ', name: 'ಪೂರ್ಣ ಹೆಸರು', mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ / ಬಳಕೆದಾರ ಐಡಿ', pass: 'ಪಾಸ್‌ವರ್ಡ್', pass2: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ', btnLogin: 'ಲಾಗಿನ್', btnReg: 'ನೋಂದಣಿ', noAcc: 'ಖಾತೆ ಇಲ್ಲವೇ?', haveAcc: 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?', logout: 'ಲಾಗ್‌ಔಟ್', hello: 'ಸ್ವಾಗತ', eFill: 'ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.', eBad: 'ಬಳಕೆದಾರ ಐಡಿ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.', eExists: 'ಈ ಬಳಕೆದಾರ ಐಡಿ ಈಗಾಗಲೇ ನೋಂದಾಯಿತವಾಗಿದೆ.', eMatch: 'ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.', eShort: 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.', eId: 'ಬಳಕೆದಾರ ಐಡಿ ಕನಿಷ್ಠ 3 ಅಕ್ಷರಗಳಿರಬೇಕು.', note: 'ಲಾಗಿನ್ ವಿವರಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ.' },
  'हिन्दी': { tag: 'किसान अनुकूल मिट्टी देखभाल', lang: 'भाषा चुनें', login: 'लॉगिन', register: 'खाता बनाएं', name: 'पूरा नाम', mobile: 'मोबाइल नंबर / यूज़र आईडी', pass: 'पासवर्ड', pass2: 'पासवर्ड की पुष्टि करें', btnLogin: 'लॉगिन', btnReg: 'रजिस्टर करें', noAcc: 'खाता नहीं है?', haveAcc: 'पहले से रजिस्टर हैं?', logout: 'लॉगआउट', hello: 'स्वागत है', eFill: 'कृपया सभी जानकारी भरें।', eBad: 'यूज़र आईडी या पासवर्ड गलत है।', eExists: 'यह यूज़र आईडी पहले से रजिस्टर है।', eMatch: 'पासवर्ड मेल नहीं खाते।', eShort: 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए।', eId: 'यूज़र आईडी कम से कम 3 अक्षर की होनी चाहिए।', note: 'लॉगिन विवरण केवल इसी डिवाइस पर सहेजे जाते हैं।' }
};

const USERS_KEY = 'bhagya-users';
const SESSION_KEY = 'bhagya-session';

const readUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); } catch { return {}; } };
const writeUsers = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u));

async function hash(text) {
  try {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch { /* fall through */ }
  let h = 5381; for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return 'x' + (h >>> 0).toString(16);
}

function LoginPage({ onLogin }) {
  const [lang, setLang] = useState(localStorage.getItem('bhagya-lang') || 'English');
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [uid, setUid] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const t = (k) => L[lang]?.[k] || L.English[k];

  const pickLang = (v) => { setLang(v); localStorage.setItem('bhagya-lang', v); setErr(''); };

  async function submit(e) {
    e.preventDefault();
    setErr('');
    const id = uid.trim().toLowerCase();
    if (!id || !pw || (mode === 'register' && (!name.trim() || !pw2))) return setErr(t('eFill'));
    setBusy(true);
    const users = readUsers();
    if (mode === 'register') {
      if (id.length < 3) { setBusy(false); return setErr(t('eId')); }
      if (pw.length < 6) { setBusy(false); return setErr(t('eShort')); }
      if (pw !== pw2) { setBusy(false); return setErr(t('eMatch')); }
      if (users[id]) { setBusy(false); return setErr(t('eExists')); }
      users[id] = { name: name.trim(), hash: await hash(id + ':' + pw) };
      writeUsers(users);
      localStorage.setItem('bhagya-lang', lang);
      onLogin({ id, name: name.trim() });
    } else {
      const u = users[id];
      if (!u || u.hash !== await hash(id + ':' + pw)) { setBusy(false); return setErr(t('eBad')); }
      localStorage.setItem('bhagya-lang', lang);
      onLogin({ id, name: u.name });
    }
    setBusy(false);
  }

  return (
    <main className="welcome login-page">
      <div className="welcome-card login-card">
        <div className="brand-mark"><Sprout size={42} /></div>
        <div className="eyebrow">{t('tag')}</div>
        <h1>BHAGYA</h1>

        <div className="login-label"><Languages size={16} /> {t('lang')}</div>
        <div className="lang-chips" role="radiogroup" aria-label={t('lang')}>
          {LANGS.map(([native, eng]) => (
            <button type="button" key={native} role="radio" aria-checked={lang === native}
              className={`lang-chip ${lang === native ? 'on' : ''}`} onClick={() => pickLang(native)}>
              <span>{native}</span><small>{eng}</small>
            </button>
          ))}
        </div>

        <div className="login-tabs">
          <button type="button" className={mode === 'login' ? 'on' : ''} onClick={() => { setMode('login'); setErr(''); }}>{t('login')}</button>
          <button type="button" className={mode === 'register' ? 'on' : ''} onClick={() => { setMode('register'); setErr(''); }}>{t('register')}</button>
        </div>

        <form className="login-form" onSubmit={submit} noValidate>
          {mode === 'register' && (
            <label className="login-field"><User size={17} />
              <input value={name} onChange={e => setName(e.target.value)} placeholder={t('name')} autoComplete="name" />
            </label>
          )}
          <label className="login-field"><Phone size={17} />
            <input value={uid} onChange={e => setUid(e.target.value)} placeholder={t('mobile')} autoComplete="username" />
          </label>
          <label className="login-field"><Lock size={17} />
            <input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} placeholder={t('pass')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            <button type="button" className="eye" onClick={() => setShow(!show)} aria-label="Show password">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </label>
          {mode === 'register' && (
            <label className="login-field"><Lock size={17} />
              <input type={show ? 'text' : 'password'} value={pw2} onChange={e => setPw2(e.target.value)} placeholder={t('pass2')} autoComplete="new-password" />
            </label>
          )}
          {err && <div className="login-error" role="alert">{err}</div>}
          <button className="primary login-submit" type="submit" disabled={busy}>
            {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
            {mode === 'login' ? t('btnLogin') : t('btnReg')}
          </button>
        </form>

        <p className="login-switch">
          {mode === 'login' ? t('noAcc') : t('haveAcc')}{' '}
          <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErr(''); }}>
            {mode === 'login' ? t('register') : t('login')}
          </button>
        </p>
        <div className="small-note">{t('note')}</div>
      </div>
    </main>
  );
}

/* Shows the login/front page first; the original app is rendered untouched after login. */
export default function Gate({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
  });
  const login = (u) => { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem(SESSION_KEY); setUser(null); };
  const lang = localStorage.getItem('bhagya-lang') || 'English';

  if (!user) return <LoginPage onLogin={login} />;
  return (
    <>
      {children}
      <button className="logout-fab" onClick={logout} title={user.name}>
        <LogOut size={15} /> {L[lang]?.logout || L.English.logout}
      </button>
    </>
  );
}
