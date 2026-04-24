import { useNavigate } from 'react-router-dom';
import './ItemCard.css';

const HeartIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path
      d="m16 28c7-4.733 14-10 14-17a6.998 6.998 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05l-2.05 2.05-2.05-2.05a6.998 6.998 0 0 0-9.9 9.9z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    />
  </svg>
);

export default function ItemCard({ item }) {
  const navigate = useNavigate();

  const goToDetail = () =>
    navigate(`/item/${encodeURIComponent(item.itemname)}`, { state: { item } });

  return (
    <div
      className="item-card"
      onClick={goToDetail}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && goToDetail()}
      aria-label={`View ${item.itemname}`}
    >
      <div className="item-card__img-wrap">
        <img
          src={item.image}
          alt={item.itemname}
          className="item-card__img"
          loading="lazy"
        />
        <button
          className="item-card__heart"
          aria-label="Save to wishlist"
          onClick={(e) => e.stopPropagation()}
        >
          <HeartIcon />
        </button>
      </div>

      <div className="item-card__meta">
        <span className="item-card__name">{item.itemname}</span>
        <span className="item-card__category">{item.category}</span>
        {item.itemprops[0] && (
          <span className="item-card__spec">
            {item.itemprops[0].label}: {item.itemprops[0].value}
          </span>
        )}
      </div>

    </div>
  );
}
