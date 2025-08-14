import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import CartItem from '../components/product/CartItem.jsx'

export default function Cart(){
  const { cartItems, clearCart } = useCart()
  const total = cartItems.reduce((s,p)=>{
    const numeric = Number(String(p.price).replace(/[^0-9.]/g,'')) || 0
    return s + numeric * (p.qty||1)
  },0).toFixed(2)

  if (cartItems.length===0) {
    return (
      <div className="text-center">
        <h1 className="h4 mb-3">הסל ריק</h1>
        <p className="text-muted mb-4">הוסף מוצרים כדי להתחיל בקנייה.</p>
        <Link to="/" className="btn btn-primary">למוצרים</Link>
      </div>
    )
  }

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-8">
        <ul className="list-group">
          {cartItems.map(item => <CartItem key={item.id} item={item} />)}
        </ul>
      </div>
      <div className="col-12 col-lg-4">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">סיכום הזמנה</h5>
            <p className="card-text">סכום ביניים: ₪{total}</p>
            <div className="d-grid gap-2">
              <Link to="/checkout" className="btn btn-success">להמשך לתשלום</Link>
              <button className="btn btn-outline-danger" onClick={clearCart}>נקה סל</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
