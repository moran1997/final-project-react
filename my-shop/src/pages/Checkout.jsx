import { useCart } from '../contexts/CartContext.jsx'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Checkout(){
  const { cartItems, clearCart } = useCart()
  const nav = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'', city:'', zip:'' })

  function onChange(e){
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function onSubmit(e){
    e.preventDefault()
    if (cartItems.length === 0) {
      alert('הסל ריק')
      return
    }
    clearCart()
    alert('תודה על רכישתך! ההזמנה התקבלה.')
    nav('/')
  }

  return (
    <div className="row">
      <div className="col-12 col-lg-8">
        <h1 className="h4 mb-3">פרטי תשלום ומשלוח</h1>
        <form onSubmit={onSubmit} className="vstack gap-3">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">שם מלא</label>
              <input required className="form-control" name="name" value={form.name} onChange={onChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">אימייל</label>
              <input required type="email" className="form-control" name="email" value={form.email} onChange={onChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">טלפון</label>
              <input required type="tel" className="form-control" name="phone" value={form.phone} onChange={onChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">עיר</label>
              <input required className="form-control" name="city" value={form.city} onChange={onChange} />
            </div>
            <div className="col-md-8">
              <label className="form-label">כתובת</label>
              <input required className="form-control" name="address" value={form.address} onChange={onChange} />
            </div>
            <div className="col-md-4">
              <label className="form-label">מיקוד</label>
              <input required className="form-control" name="zip" value={form.zip} onChange={onChange} />
            </div>
          </div>
          <button className="btn btn-success" type="submit">שלח הזמנה</button>
        </form>
      </div>
      <div className="col-12 col-lg-4">
        <div className="alert alert-info mt-4 mt-lg-0">
          אין סליקה אמיתית – זהו טופס הדגמה בלבד.
        </div>
      </div>
    </div>
  )
}
