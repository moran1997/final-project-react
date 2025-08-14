import Button from '../common/Button.jsx'
import { useCart } from '../../contexts/CartContext.jsx'

export default function CartItem({ item }){
  const { removeFromCart, changeQty } = useCart()
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <img src={item.images[0]} alt={item.name} style={{width:60,height:60,objectFit:'cover'}} />
        <div>
          <div className="fw-semibold">{item.name}</div>
          <div className="text-muted small">{item.price}</div>
        </div>
      </div>
      <div className="d-flex align-items-center gap-2">
        <Button className="btn-outline-secondary" onClick={() => changeQty(item.id, -1)}>-</Button>
        <span className="px-2">{item.qty}</span>
        <Button className="btn-outline-secondary" onClick={() => changeQty(item.id, 1)}>+</Button>
        <Button className="btn-outline-danger" onClick={() => removeFromCart(item.id)}>הסר</Button>
      </div>
    </li>
  )
}
