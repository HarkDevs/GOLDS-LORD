import { useState, useEffect } from 'react';
import Header from './Header/Header';
import ProductCard from './ProductCard/ProductCard';
import Footer from './Footer/Footer';
import './App.css';

/* ============ DATA ============ */

const products = [
  {
    id: 1,
    name: 'Royal Solitaire Ring',
    category: 'Uzuk',
    filterKey: 'uzuk',
    price: 12500000,
    oldPrice: 15000000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    isNew: true,
    isBestSeller: true,
    discount: 17,
  },
  {
    id: 2,
    name: 'Diamond Eternity Band',
    category: 'Uzuk',
    filterKey: 'uzuk',
    price: 8900000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    isBestSeller: true,
  },
  {
    id: 3,
    name: 'Pearl Drop Earrings',
    category: "Sirg'a",
    filterKey: 'sirga',
    price: 4200000,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    rating: 4,
    isNew: true,
  },
  {
    id: 4,
    name: 'Gold Chain Necklace',
    category: 'Marjon',
    filterKey: 'marjon',
    price: 6700000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    rating: 5,
  },
  {
    id: 5,
    name: 'Vintage Sapphire Ring',
    category: 'Uzuk',
    filterKey: 'uzuk',
    price: 18000000,
    oldPrice: 21000000,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    isBestSeller: true,
    discount: 14,
  },
  {
    id: 6,
    name: 'Diamond Tennis Bracelet',
    category: 'Braslet',
    filterKey: 'braslet',
    price: 22500000,
    oldPrice: 25000000,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    isBestSeller: true,
    discount: 10,
  },
  {
    id: 7,
    name: 'Emerald Pendant',
    category: 'Marjon',
    filterKey: 'marjon',
    price: 9800000,
    image: 'https://images.unsplash.com/photo-1603561596112-db1d3d8dfc6f?auto=format&fit=crop&w=800&q=80',
    rating: 4,
    isNew: true,
  },
  {
    id: 8,
    name: 'Classic Gold Hoops',
    category: "Sirg'a",
    filterKey: 'sirga',
    price: 3900000,
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80',
    rating: 4,
  },
];

const categories = [
  {
    name: 'Uzuklar',
    count: 124,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: "Sirg'alar",
    count: 89,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Marjonlar',
    count: 56,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Brasletlar',
    count: 41,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: "To'y to'plami",
    count: 28,
    image: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=700&q=80',
  },
];

const testimonials = [
  {
    name: 'Nilufar Karimova',
    role: 'Toshkent',
    text: "To'yim uchun to'plam oldim — sifat va dizayn shunchaki ajoyib. Har bir detalga e'tibor berilgan. Rahmat GOLDS LORD!",
    rating: 5,
  },
  {
    name: 'Aziza Rahimova',
    role: 'Samarqand',
    text: "Uzoq vaqt davomida ishonchli zargar izlagan edim. Endi faqat shu yerdan xarid qilaman. Xizmat a'lo darajada.",
    rating: 5,
  },
  {
    name: 'Dilnoza Yusupova',
    role: 'Toshkent',
    text: "Tug'ilgan kunimga marjon sovg'a qildim va shunchaki hayratda qoldim. Haqiqiy premium sifat, o'z vaqtida yetkazib berish.",
    rating: 5,
  },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80',
];

/* ============ SCROLL PROGRESS ============ */

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
};

/* ============ MARQUEE ============ */

const Marquee = () => {
  const items = [
    'GOLDS LORD',
    'PREMIUM JEWELRY',
    'SINCE 2008',
    'HANDCRAFTED',
    '999.9 GOLD',
    'FOREVER ELEGANCE',
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        <div className="marquee-group">
          {items.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
              <span className="marquee-sep">◆</span>
            </span>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {items.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
              <span className="marquee-sep">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============ APP ============ */

function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filters = [
    { key: 'all', label: 'Barchasi' },
    { key: 'uzuk', label: 'Uzuklar' },
    { key: 'sirga', label: "Sirg'alar" },
    { key: 'marjon', label: 'Marjonlar' },
    { key: 'braslet', label: 'Brasletlar' },
  ];

  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.filterKey === activeFilter);

  return (
    <div className="app">
      <ScrollProgress />
      <Header />

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-glow hero-glow-1"></div>
            <div className="hero-glow hero-glow-2"></div>
            <div className="hero-glow hero-glow-3"></div>
          </div>

          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-tag">
                <span className="hero-tag-dot"></span>
                <span>2025 PREMIUM KOLLEKSIYA</span>
              </div>

              <h1 className="hero-title">
                <span className="hero-word">
                  <span>Zamonaviy</span>
                </span>
                <span className="hero-word hero-italic">
                  <span>zargarlik</span>
                </span>
                <span className="hero-word">
                  <span>san'ati</span>
                </span>
              </h1>

              <p className="hero-desc">
                2008-yildan buyon qo'lda ishlangan premium zargarlik buyumlari.
                Har bir asar — ustaning mehr bilan yaratgan san'ati.
              </p>

              <div className="hero-actions">
                <a href="#catalog" className="btn btn-primary">
                  Katalogni ko'rish
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a href="#about" className="btn btn-ghost">
                  Biz haqimizda
                </a>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="stat-num">15+</span>
                  <span className="stat-label">Yillik tajriba</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-num">5000+</span>
                  <span className="stat-label">Mamnun mijozlar</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-num">100%</span>
                  <span className="stat-label">Sof oltin</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=1200&q=80"
                  alt="GOLDS LORD kolleksiyasi"
                  className="hero-image"
                />
                <div className="hero-badge-top">SINCE 2008</div>
                <div className="hero-float-card">
                  <span className="float-icon">◆</span>
                  <div>
                    <strong>999.9 Oltin</strong>
                    <span>Sertifikatlangan sifat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-scroll">
            <span className="hero-scroll-text">SCROLL</span>
            <div className="hero-scroll-track">
              <div className="hero-scroll-dot"></div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <Marquee />

        {/* ================= TRUST ================= */}
        <section className="trust">
          <div className="container">
            <div className="trust-grid">
              <div className="trust-item">
                <span className="trust-icon">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </span>
                <div>
                  <strong>Bepul yetkazish</strong>
                  <span>500k so'mdan yuqori buyurtmada</span>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <div>
                  <strong>Sertifikatlangan</strong>
                  <span>100% haqiqiy 999.9 oltin</span>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.5 15a9 9 0 1 1-3.2-10.7L23 10" />
                  </svg>
                </span>
                <div>
                  <strong>30 kun qaytarish</strong>
                  <span>Hech qanday savol bermasdan</span>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 3h12l4 6-10 12L2 9z" />
                    <path d="M11 3 8 9l4 12 4-12-3-6" />
                    <path d="M2 9h20" />
                  </svg>
                </span>
                <div>
                  <strong>Umrbod xizmat</strong>
                  <span>Tozalash va ta'mirlash</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CATEGORIES ================= */}
        <section className="categories-section" id="collections">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">KATEGORIYALAR</span>
              <h2 className="section-title">Nafis to'plamlar</h2>
              <p className="section-desc">
                Har bir lahzaga munosib zargarlik buyumini tanlang
              </p>
            </div>

            <div className="categories-grid">
              {categories.map((cat, i) => (
                <a
                  key={cat.name}
                  href="#catalog"
                  className="category-card reveal"
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <img src={cat.image} alt={cat.name} className="category-img" />
                  <div className="category-overlay" />
                  <div className="category-info">
                    <h3>{cat.name}</h3>
                    <span>{cat.count} dona</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FEATURED ================= */}
        <section className="featured" id="catalog">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">KATALOG</span>
              <h2 className="section-title">Tanlangan buyumlar</h2>
              <p className="section-desc">
                Eng ko'p sevilgan va mashhur buyumlarimiz
              </p>
            </div>

            <div className="filter-tabs reveal">
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`filter-tab ${activeFilter === f.key ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="products-grid">
              {filteredProducts.map((p, i) => (
                <div
                  key={p.id}
                  className="product-grid-item"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>

            <div className="featured-cta reveal">
              <a href="#catalog" className="btn btn-outline">
                Barcha mahsulotlar
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ================= COLLECTIONS BANNER ================= */}
        <section
          className="collections-banner"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(10,10,10,0.88), rgba(10,10,10,0.5)), url('https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2000&q=80')",
          }}
        >
          <div className="collections-inner reveal">
            <span className="collections-eyebrow">MAXSUS TO'PLAM</span>
            <h2 className="collections-title">
              Bridal
              <br />
              <em>Collection 2025</em>
            </h2>
            <p className="collections-desc">
              To'y kuni uchun maxsus ishlangan nafis to'plamlar. Har bir buyum
              alohida ustaxona sharoitida qo'lda yaratiladi va sevgi bilan
              bezatiladi.
            </p>
            <a href="#catalog" className="btn btn-gold">
              To'plamni ko'rish
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </section>

        {/* ================= CRAFT ================= */}
        <section className="craft" id="about">
          <div className="container">
            <div className="craft-grid">
              <div className="craft-visual reveal">
                <div className="craft-frame"></div>
                <img
                  src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80"
                  alt="Ustaxona"
                  className="craft-img"
                />
                <div className="craft-badge">
                  <span className="craft-badge-num">15+</span>
                  <span className="craft-badge-label">
                    Yillik
                    <br />
                    tajriba
                  </span>
                </div>
              </div>

              <div className="craft-content reveal">
                <span className="section-eyebrow section-eyebrow-left">
                  BIZ HAQIMIZDA
                </span>
                <h2 className="section-title section-title-left">
                  Har bir asar —<br />
                  <em>san'at</em>
                </h2>
                <p className="craft-desc">
                  2008-yilda tashkil topgan GOLDS LORD bugungi kunda
                  O'zbekistondagi eng nufuzli zargarlik uylaridan biri. Biz har
                  bir buyumni mehr bilan, an'anaviy usullar va zamonaviy
                  dizaynni uyg'unlashtirib yaratamiz.
                </p>

                <ul className="craft-list">
                  <li>
                    <span className="craft-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    Qo'lda ishlangan premium buyumlar
                  </li>
                  <li>
                    <span className="craft-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    Xalqaro sifat sertifikatlari
                  </li>
                  <li>
                    <span className="craft-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    Individual dizayn buyurtmalari
                  </li>
                </ul>

                <a href="#catalog" className="btn btn-primary">
                  Batafsil ma'lumot
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section className="testimonials">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">FIKRLAR</span>
              <h2 className="section-title">Mijozlarimiz nima deydi</h2>
              <p className="section-desc">
                5000 dan ortiq mamnun mijozlarimizning ishonchi
              </p>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  className="testimonial-card reveal"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="testimonial-quote">"</div>
                  <div className="testimonial-stars">
                    {[...Array(t.rating)].map((_, idx) => (
                      <svg key={idx} width="16" height="16" viewBox="0 0 24 24" fill="#d4af37">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.name.charAt(0)}</div>
                    <div className="author-info">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INSTAGRAM ================= */}
        <section className="instagram">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">INSTAGRAM</span>
              <h2 className="section-title">@goldslord_uz</h2>
              <p className="section-desc">
                Yangi kolleksiyalar va ilhom uchun bizni kuzatib boring
              </p>
            </div>

            <div className="instagram-grid">
              {instagramImages.map((img, i) => (
                <a
                  key={i}
                  href="#instagram"
                  className="instagram-item reveal"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <img src={img} alt={`Instagram ${i + 1}`} loading="lazy" />
                  <div className="instagram-overlay">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="cta">
          <div className="cta-bg">
            <span className="cta-orb cta-orb-1">◆</span>
            <span className="cta-orb cta-orb-2">◆</span>
          </div>
          <div className="cta-inner reveal">
            <span className="cta-eyebrow">BOG'LANISH</span>
            <h2 className="cta-title">
              O'zingizga munosib
              <br />
              <em>asarni</em> toping
            </h2>
            <p className="cta-desc">
              Mutaxassislarimiz sizga eng nafis buyumni tanlashda yordam
              berishadi
            </p>
            <div className="cta-actions">
              <a href="#contact" className="btn btn-gold">
                Do'konga tashrif
              </a>
              <a href="tel:+998901234567" className="btn btn-ghost-light">
                +998 90 123 45 67
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;