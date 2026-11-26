import { useState, useRef, useEffect } from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const {
    id,
    name,
    category = 'Uzuk',
    price,
    oldPrice,
    image,
    rating = 5,
    isNew = false,
    isBestSeller = false,
    discount,
  } = product;

  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [burst, setBurst] = useState(false);
  const burstTimer = useRef(null);

  /* Clean timers on unmount */
  useEffect(() => {
    return () => {
      if (burstTimer.current) clearTimeout(burstTimer.current);
    };
  }, []);

  const formatPrice = (num) => new Intl.NumberFormat('uz-UZ').format(num) + " so'm";

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1700);
  };

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    if (next) {
      setBurst(true);
      if (burstTimer.current) clearTimeout(burstTimer.current);
      burstTimer.current = setTimeout(() => setBurst(false), 750);
    }
  };

  const handleImageError = (e) => {
    e.currentTarget.style.opacity = '0';
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {/* Image link */}
        <a href={`#product-${id}`} className="product-image-link" aria-label={name}>
          <img
            src={image}
            alt={name}
            className="product-image"
            loading="lazy"
            onError={handleImageError}
          />
        </a>

        {/* Shine sweep overlay */}
        <span className="product-shine" aria-hidden="true" />

        {/* Gradient hover overlay */}
        <span className="product-gradient" aria-hidden="true" />

        {/* Badges */}
        <div className="product-badges">
          {isNew && <span className="badge badge-new">YANGI</span>}
          {isBestSeller && <span className="badge badge-best">TOP</span>}
          {discount && <span className="badge badge-discount">-{discount}%</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label="Sevimlilarga qo'shish"
          aria-pressed={liked}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>

          {/* Burst particles */}
          {burst && (
            <span className="like-burst" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="like-particle"
                  style={{ '--angle': `${i * 60}deg` }}
                />
              ))}
            </span>
          )}
        </button>

        {/* Quick add */}
        <button
          className={`quick-add ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
          aria-label="Savatga qo'shish"
        >
          {added ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Qo'shildi</span>
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
              <span>Savatga</span>
            </>
          )}
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>

        <h3 className="product-name">
          <a href={`#product-${id}`}>{name}</a>
        </h3>

        <div className="product-rating" aria-label={`Reyting: ${rating} dan 5`}>
          <div className="rating-stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg
                key={i}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                className={i < rating ? 'star filled' : 'star'}
                fill={i < rating ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="rating-value">{rating}.0</span>
        </div>

        <div className="product-price">
          <span className="price-current">{formatPrice(price)}</span>
          {oldPrice && <span className="price-old">{formatPrice(oldPrice)}</span>}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;