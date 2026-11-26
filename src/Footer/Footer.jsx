import { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  /* Scroll progress for back-to-top ring */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, p)));
      setShowTop(h.scrollTop > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  const year = new Date().getFullYear();

  // SVG ring circumference: 2 * pi * 22 = 138.2
  const RING_CIRC = 138.2;

  return (
    <footer className="footer" id="contact">
      {/* ===== Giant brand mark ===== */}
      <div className="footer-megabrand" aria-hidden="true">
        <span>GOLDS LORD</span>
      </div>

      {/* ===== Newsletter ===== */}
      <section className="footer-newsletter">
        <div className="footer-newsletter-inner">
          <div className="newsletter-text">
            <span className="newsletter-label">✦ EKSKLYUZIV TAKLIFLAR</span>
            <h2 className="newsletter-title">
              Birinchi bo'lib
              <br />
              <em>xabardor bo'ling</em>
            </h2>
            <p className="newsletter-desc">
              Yangi kolleksiyalar, maxsus chegirmalar va shaxsiy takliflar
              haqida email orqali birinchi bo'lib biling.
            </p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-field">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email manzilingiz"
                required
                aria-label="Email"
              />
              <button type="submit" className="newsletter-btn">
                {subscribed ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Obuna
                  </>
                ) : (
                  <>
                    Obuna bo'lish
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </button>
            </div>
            {subscribed && (
              <p className="newsletter-success">
                ✓ Rahmat! Siz muvaffaqiyatli obuna bo'ldingiz.
              </p>
            )}
            <p className="newsletter-note">
              Obuna bo'lish orqali siz <a href="#privacy">maxfiylik siyosati</a>ga rozilik bildirasiz.
            </p>
          </form>
        </div>
      </section>

      {/* ===== Main ===== */}
      <div className="footer-main">
        <div className="footer-main-inner">
          {/* Brand */}
          <div className="footer-col footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">◆</span>
              <div className="footer-logo-text">
                <span className="footer-logo-title">GOLDS LORD</span>
                <span className="footer-logo-sub">PREMIUM JEWELRY</span>
              </div>
            </a>
            <p className="footer-about">
              2008-yildan buyon qo'lda ishlangan zargarlik buyumlari. Har bir
              asar — ustaning mehr bilan yaratgan san'ati.
            </p>
            <div className="footer-socials">
              {[
                {
                  label: 'Instagram',
                  path: (
                    <>
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </>
                  ),
                },
                {
                  label: 'Facebook',
                  path: (
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  ),
                },
                {
                  label: 'Telegram',
                  path: (
                    <path
                      d="M21.9 4.3 18.6 20c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.3-.1-.5-.6-.2L6.1 13.5l-4.8-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"
                      fill="currentColor"
                      stroke="none"
                    />
                  ),
                },
                {
                  label: 'YouTube',
                  path: (
                    <>
                      <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2C5.1 20 12 20 12 20s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z" />
                      <polygon points="10 15 15 12 10 9" fill="currentColor" stroke="none" />
                    </>
                  ),
                },
              ].map((s, i) => (
                <a
                  key={s.label}
                  href="#social"
                  aria-label={s.label}
                  className="social-link"
                  style={{ '--i': i }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    {s.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Catalog */}
          <div className="footer-col">
            <h4 className="footer-heading">Katalog</h4>
            <ul className="footer-links">
              <li><a href="#catalog">Uzuklar</a></li>
              <li><a href="#catalog">Sirg'alar</a></li>
              <li><a href="#catalog">Marjonlar</a></li>
              <li><a href="#catalog">Brasletlar</a></li>
              <li><a href="#catalog">To'y to'plamlari</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Kompaniya</h4>
            <ul className="footer-links">
              <li><a href="#about">Biz haqimizda</a></li>
              <li><a href="#craft">Hunarmandchilik</a></li>
              <li><a href="#stores">Do'konlar</a></li>
              <li><a href="#career">Karyera</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer-col">
            <h4 className="footer-heading">Yordam</h4>
            <ul className="footer-links">
              <li><a href="#delivery">Yetkazib berish</a></li>
              <li><a href="#return">Qaytarish</a></li>
              <li><a href="#size">O'lcham qo'llanmasi</a></li>
              <li><a href="#warranty">Kafolat</a></li>
              <li><a href="#faq">Ko'p so'raladigan</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Bog'lanish</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>Toshkent sh., Amir Temur ko'chasi 108, "Gold Plaza"</span>
              </li>
              <li>
                <span className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
                <a href="tel:+998901234567">+998 90 123 45 67</a>
              </li>
              <li>
                <span className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </span>
                <a href="mailto:hello@goldslord.uz">hello@goldslord.uz</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ===== Bottom ===== */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © {year} GOLDS LORD. Barcha huquqlar himoyalangan.
          </p>

          <div className="footer-payments">
            <span className="payment-label">To'lov:</span>
            <div className="payment-logos">
              {['UZCARD', 'HUMO', 'VISA', 'MC', 'PAYME', 'CLICK'].map((p) => (
                <span key={p} className="payment-badge">{p}</span>
              ))}
            </div>
          </div>

          <ul className="footer-legal">
            <li><a href="#privacy">Maxfiylik</a></li>
            <li><a href="#terms">Shartlar</a></li>
            <li><a href="#sitemap">Sayt xaritasi</a></li>
          </ul>
        </div>
      </div>

      {/* ===== Back to top with progress ring ===== */}
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yuqoriga"
      >
        <svg className="back-to-top-ring" viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r="22"
            fill="none"
            stroke="rgba(212, 175, 55, 0.25)"
            strokeWidth="2"
          />
          <circle
            cx="25"
            cy="25"
            r="22"
            fill="none"
            stroke="#d4af37"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRC}
            strokeDashoffset={RING_CIRC - (RING_CIRC * scrollProgress) / 100}
            transform="rotate(-90 25 25)"
            style={{ transition: 'stroke-dashoffset 0.15s linear' }}
          />
        </svg>
        <svg className="back-to-top-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;