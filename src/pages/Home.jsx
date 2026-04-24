import { useMemo, useState } from 'react';
import catalogData from '../data/data.json';
import CategorySection from '../components/CategorySection';
import './Home.css';

const CATEGORY_ORDER = ['Cars', 'Bikes', 'Phones', 'Computers'];

const SearchIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor">
    <path d="M13 24c6.075 0 11-4.925 11-11S19.075 2 13 2 2 6.925 2 13s4.925 11 11 11zm8.222-3.19 7.484 7.484-1.414 1.414-7.484-7.484A12.96 12.96 0 0 1 20.394 19.4z"/>
  </svg>
);

const ClearIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
    <path d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1zm3.536 3.464a.75.75 0 0 0-1.061 0L8 6.939 5.525 4.464a.75.75 0 1 0-1.061 1.061L6.939 8l-2.475 2.475a.75.75 0 1 0 1.061 1.061L8 9.061l2.475 2.475a.75.75 0 1 0 1.061-1.061L9.061 8l2.475-2.475a.75.75 0 0 0 0-1.061z"/>
  </svg>
);

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const grouped = useMemo(() => {
    const q = search.trim().toLowerCase();
    const byCategory =
      activeCategory === 'All'
        ? catalogData
        : catalogData.filter((i) => i.category === activeCategory);

    const filtered = q
      ? byCategory.filter(
          (item) =>
            item.itemname.toLowerCase().includes(q) ||
            item.itemprops.some(
              (p) =>
                p.label.toLowerCase().includes(q) ||
                p.value.toLowerCase().includes(q)
            )
        )
      : byCategory;

    return filtered.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});
  }, [search, activeCategory]);

  const categories = CATEGORY_ORDER.filter((c) => grouped[c]);
  const totalShown = categories.reduce((n, c) => n + grouped[c].length, 0);

  return (
    <div className="home">
      <header className="home__header">
        <div className="home__nav">
          <span className="home__logo">catalog</span>

          <div className="home__search-pill">
            <span className="home__search-icon-wrap" aria-hidden="true">
              <SearchIcon />
            </span>
            <input
              className="home__search-input"
              type="search"
              placeholder="Search products, specs…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search catalog"
            />
            {search && (
              <button
                className="home__search-clear"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <ClearIcon />
              </button>
            )}
          </div>
        </div>

        <div className="home__tabs-track">
          <div className="home__tabs">
            {['All', ...CATEGORY_ORDER].map((cat) => (
              <button
                key={cat}
                className={`home__tab${activeCategory === cat ? ' home__tab--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="home__main">
        {search && totalShown > 0 && (
          <p className="home__results-count">
            {totalShown} result{totalShown !== 1 ? 's' : ''} for &ldquo;{search}&rdquo;
          </p>
        )}

        {categories.length === 0 ? (
          <div className="home__empty">
            <p>No products found</p>
            <button
              onClick={() => {
                setSearch('');
                setActiveCategory('All');
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          categories.map((cat) => (
            <CategorySection key={cat} category={cat} items={grouped[cat]} />
          ))
        )}
      </main>
    </div>
  );
}
