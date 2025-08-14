import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { useCart } from '../../contexts/CartContext.jsx';

export default function ProductCard({ product, favorites = [], setFavorites = null }) {
  const { addToCart } = useCart();
  const isFavorite = favorites.includes(product?.id);

  const toggleFavorite = () => {
    if (!setFavorites) return;
    if (isFavorite) {
      setFavorites(favorites.filter(id => id !== product.id));
    } else {
      setFavorites([...favorites, product.id]);
    }
  };

  return (
    <div className="card h-100 shadow-sm">
      <img src={product.images[0]} className="card-img-top" alt={product.name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted small flex-grow-1">{product.description}</p>

        <span className="product-price mt-2">{product.price}</span>

        <div className="d-flex gap-2 flex-wrap mt-3">
          <Link to={`/product/${product.id}`} className="btn btn-outline-secondary">פרטים</Link>
          <Button className="btn-success" onClick={() => addToCart(product)}>הוסף לסל</Button>
          {setFavorites && (
            <Button
              className={isFavorite ? "btn-danger" : "btn-outline-danger"}
              onClick={toggleFavorite}
            >
              {isFavorite ? 'הסר מהמועדפים' : 'הוסף למועדפים'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}