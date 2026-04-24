import ItemCard from './ItemCard';
import './CategorySection.css';

export default function CategorySection({ category, items }) {
  return (
    <section className="category-section" id={`cat-${category}`}>
      <div className="category-section__header">
        <h2 className="category-section__title">{category}</h2>
        <span className="category-section__count">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="category-section__grid">
        {items.map((item) => (
          <ItemCard key={item.itemname} item={item} />
        ))}
      </div>
    </section>
  );
}
