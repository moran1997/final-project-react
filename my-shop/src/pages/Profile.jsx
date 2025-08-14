import { useUser } from '../contexts/UserContext.jsx'
import { useState } from 'react'

export default function Profile(){
  const { user, login, logout } = useUser()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  if (user) {
    return (
      <div className="vstack gap-3">
        <h1 className="h4">אזור אישי</h1>
        <div className="card">
          <div className="card-body">
            <div><strong>שם:</strong> {user.name}</div>
            <div><strong>אימייל:</strong> {user.email}</div>
            <div><strong>טלפון:</strong> {user.phone}</div>
            <button className="btn btn-outline-secondary mt-3" onClick={logout}>התנתק</button>
          </div>
        </div>
      </div>
    )
  }

  function handleSubmit(e){
    e.preventDefault()
    login({ name, email, phone })
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6">
        <h1 className="h4 mb-3">התחברות / הרשמה</h1>
        <form onSubmit={handleSubmit} className="vstack gap-3">
          <div>
            <label className="form-label">שם מלא</label>
            <input required className="form-control" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div>
            <label className="form-label">אימייל</label>
            <input required type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div>
            <label className="form-label">טלפון</label>
            <input required type="tel" className="form-control" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit">שמור והתחבר</button>
        </form>
      </div>
    </div>
  )
}
