import { useState, useMemo } from 'react';
import { useProducts } from '../contexts/ProductsContext.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import CategoryList from '../components/category/CategoryList.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js'; 

export default function Home() {
  const { products, categories, loading } = useProducts();
  const [q, setQ] = useState('');
  const [favorites, setFavorites] = useLocalStorage('favorites', []); 

  const filtered = useMemo(() => {
    const term = q.trim();
    if (!term) return products;
    return products.filter(p =>
      p.name.includes(term) || p.description.includes(term)
    );
  }, [q, products]);

  if (loading) return <div>טוען נתונים...</div>;

  return (
    <div className="vstack gap-4">
      <div className="p-3 bg-light rounded-3">
        <h1 className="h4 mb-3">ברוך הבא לחנות</h1>
        <p className="mb-3 text-muted">מצא את המוצר הבא שלך. למטה תמצא קטגוריות ומוצרים מומלצים.</p>
        <SearchBar value={q} onChange={setQ} placeholder="חפש מוצר..." />
      </div>

      <section>
        <h2 className="h5 mb-3">קטגוריות</h2>
        <CategoryList categories={categories} />
      </section>

      <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">מוצרים</h2>
          <div className="text-muted small">{filtered.length} תוצאות</div>
        </div>
        <div className="row g-3">
          {filtered.map(p => (
            <div key={p.id} className="col-12 col-md-6 col-lg-3">
              <ProductCard
                product={p}
                favorites={favorites}         
                setFavorites={setFavorites}   
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}