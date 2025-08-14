import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../contexts/ProductsContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import ProductGallery from '../components/product/ProductGallery.jsx'
import Button from '../components/common/Button.jsx'

export default function Product(){
  const { prodId } = useParams()
  const { products, loading } = useProducts()
  const { addToCart } = useCart()

  if (loading) return <div>טוען...</div>
  const product = products.find(p => String(p.id) === String(prodId))
  if (!product) return <div className="alert alert-warning">מוצר לא נמצא. <Link to="/">חזרה לבית</Link></div>

  return (
    <div className="row g-4">
      <div className="col-12 col-md-6">
        <img src={product.images[0]} alt={product.name} className="main-image" />
        <div className="mt-3"><ProductGallery images={product.images.slice(1)} /></div>
      </div>
      <div className="col-12 col-md-6">
        <h1 className="h4 mb-2">{product.name}</h1>
        <div className="text-success h5 mb-3">{product.price}</div>
        <p className="text-muted">{product.description}</p>
        <div className="d-flex gap-2">
          <Button className="btn-success" onClick={() => addToCart(product)}>הוסף לסל</Button>
          <Link to="/cart" className="btn btn-outline-secondary">לסל הקניות</Link>
        </div>
        <div className="accordion mt-4" id="acc">
          <div className="accordion-item">
          </div>
        </div>
      </div>
    </div>
  )
}
