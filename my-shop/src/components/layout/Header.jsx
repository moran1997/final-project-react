import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext.jsx'
import { useUser } from '../../contexts/UserContext.jsx'

export default function Header() {
  const { cartItems } = useCart()
  const { user } = useUser()
  const cartCount = cartItems.reduce((s, p) => s + (p.qty||1), 0)

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom mb-3">
      <div className="container">
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">בית</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/favorites">מועדפים</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/cart">סל ({cartCount})</NavLink></li>
          </ul>
          <div className="d-flex gap-2 align-items-center">
            <NavLink className="btn btn-outline-primary" to="/profile">
              {user ? `שלום, ${user.name}` : 'התחברות'}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
