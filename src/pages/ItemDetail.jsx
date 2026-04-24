import { useLocation, useNavigate, useParams } from 'react-router-dom';
import catalogData from '../data/data.json';
import './ItemDetail.css';

const CATEGORY_ICONS = {
  Cars: '🚗',
  Bikes: '🏍️',
  Phones: '📱',
  Computers: '💻',
};

const BackIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 28 8.707 16.707a1 1 0 0 1 0-1.414L20 4"/>
  </svg>
);

const ShareIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M27 18v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9M16 3v18M10 9l6-6 6 6"/>
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m16 28c7-4.733 14-10 14-17a6.998 6.998 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05l-2.05 2.05-2.05-2.05a6.998 6.998 0 0 0-9.9 9.9z"/>
  </svg>
);

export default function ItemDetail() {
  const { itemname } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const item =
    state?.item ??
    catalogData.find((i) => encodeURIComponent(i.itemname) === itemname);

  if (!item) {
    return (
      <div className="detail-notfound">
        <p>Item not found.</p>
        <button onClick={() => navigate('/')}>Back to Catalog</button>
      </div>
    );
  }

  const icon = CATEGORY_ICONS[item.category] ?? '📦';

  return (
    <div className="detail">
      {/* Navbar */}
      <nav className="detail__nav">
        <div className="detail__nav-inner">
          <button className="detail__nav-back" onClick={() => navigate(-1)} aria-label="Go back">
            <BackIcon />
          </button>
          <span className="detail__nav-logo" onClick={() => navigate('/')}>catalog</span>
          <div className="detail__nav-actions">
            <button className="detail__icon-btn" aria-label="Share">
              <ShareIcon />
            </button>
            <button className="detail__icon-btn" aria-label="Save to wishlist">
              <HeartIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero image */}
      <div className="detail__hero">
        <img src={item.image} alt={item.itemname} className="detail__img" />
      </div>

      {/* Two-column content */}
      <div className="detail__content">

        {/* ── Left: main content ── */}
        <div className="detail__main">
          <div className="detail__title-block">
            <h1 className="detail__name">{item.itemname}</h1>
            <p className="detail__category-line">
              <span className="detail__cat-icon">{icon}</span>
              {item.category}
            </p>
          </div>

          <hr className="detail__rule" />

          <div className="detail__specs-heading">
            <h2 className="detail__specs-title">Specifications</h2>
            <span className="detail__specs-sub">
              {item.itemprops.length} attribute{item.itemprops.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="detail__specs-list">
            {item.itemprops.map((prop) => (
              <div key={prop.label} className="detail__spec-row">
                <span className="detail__spec-label">{prop.label}</span>
                <span className="detail__spec-value">{prop.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: sticky booking-style panel (desktop only) ── */}
        <aside className="detail__panel">
          <div className="detail__panel-card">
            <span className="detail__panel-badge">
              {icon} {item.category}
            </span>
            <h3 className="detail__panel-name">{item.itemname}</h3>

            <hr className="detail__rule" />

            <div className="detail__panel-rows">
              {item.itemprops.map((prop) => (
                <div key={prop.label} className="detail__panel-row">
                  <span className="detail__panel-label">{prop.label}</span>
                  <span className="detail__panel-value">{prop.value}</span>
                </div>
              ))}
            </div>

            <button className="detail__cta">Reserve</button>
            <p className="detail__disclaimer">Specifications may vary by region</p>
          </div>
        </aside>

      </div>
    </div>
  );
}
