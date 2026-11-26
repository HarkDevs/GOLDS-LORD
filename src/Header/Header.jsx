import { useState, useEffect, useRef } from 'react';
import './Header.css';

const ANNOUNCEMENTS = [
  { text: '✦ Bepul yetkazib berish — 500 000 so\'mdan yuqori buyurtmalarga' },
  { text: '◆ Yangi 2025 Bridal Collection — endi mavjud' },
  { text: '✦ Barcha uzuklarga 15% chegirma — cheklangan muddat' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [annIndex, setAnnIndex] = useState(0);
  const [cartCount] = useState(3);
  const searchInputRef = useRef(null);

  /* Scroll state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Announcement rotate */
  useEffect(() => {
    const id = setInterval(() => {
      setAnnIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  /* Body lock */
  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, searchOpen]);

  /* Focus search input */
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 400);
    }
  }, [searchOpen]);

  /* ESC to close */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navLinks = [
    { label: 'Bosh sahifa', href: '#home' },
    { label: 'Katalog', href: '#catalog' },
    { label: "To'plamlar", href: '#collections' },
    { label: 'Biz haqimizda', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ];

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <>
      {/* ===== Announcement bar ===== */}
      <div className="ann-bar">
        <div className="ann-inner">
          <div className="ann-msg-wrap">
            {ANNOUNCEMENTS.map((a, i) => (
              <span
                key={i}
                className={`ann-msg ${i === annIndex ? 'active' : ''}`}
              >
                {a.text}
              </span>
            ))}
          </div>
          <div className="ann-right">
            <a href="tel:+998901234567">+998 90 123 45 67</a>
            <span className="ann-sep">|</span>
            <a href="#contact">Do'kon manzili</a>
          </div>
        </div>
      </div>

      {/* ===== Main header ===== */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Mobile hamburger */}
          <button
            className={`burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menyu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Logo */}
          <a href="#home" className="logo" onClick={closeAll}>
            <span className="logo-icon">◆</span>
            <div className="logo-text">
              <span className="logo-title">GOLDS LORD</span>
              <span className="logo-sub">PREMIUM JEWELRY</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} style={{ '--i': i }}>
                  <a href={link.href} onClick={closeAll}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-mobile-footer">
              <a href="tel:+998901234567" className="nav-mobile-phone">
                +998 90 123 45 67
              </a>
              <span>Har kuni 9:00 – 21:00</span>
            </div>
          </nav>

          {/* Actions */}
          <div className="actions">
            <button
              className="action-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Qidirish"
              data-tip="Qidirish"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>

            <button className="action-btn hide-sm" aria-label="Sevimlilar" data-tip="Sevimlilar">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
            </button>

            <button className="action-btn cart-btn" aria-label="Savat" data-tip="Savat">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
              <span className="cart-badge">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== Mobile overlay ===== */}
      <div
        className={`page-overlay ${menuOpen ? 'show' : ''}`}
        onClick={closeAll}
        aria-hidden="true"
      />

      {/* ===== Search overlay ===== */}
      <div className={`search-overlay ${searchOpen ? 'open' : ''}`}>
        <button
          className="search-close"
          onClick={() => setSearchOpen(false)}
          aria-label="Yopish"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="search-content">
          <span className="search-eyebrow">QIDIRUV</span>
          <div className="search-field">
            <svg className="search-field-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Uzuk, sirg'a, marjon..."
              className="search-input"
            />
            <button className="search-submit">Qidirish</button>
          </div>
          <div className="search-tags">
            <span className="search-tag-label">Mashhur:</span>
            {['Uzuklar', "Sirg'alar", 'Bridal 2025', 'Oltin', 'Olmos'].map((tag) => (
              <button key={tag} className="search-tag">{tag}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;