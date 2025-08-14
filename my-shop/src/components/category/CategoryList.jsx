import { Link } from 'react-router-dom'

export default function CategoryList({ categories }){
  return (
    <div className="d-flex flex-wrap gap-2">
      {categories.map(cat => (
        <Link key={cat.id} to={`/category/${cat.id}`} className="btn btn-outline-primary">
          {cat.name}
        </Link>
      ))}
    </div>
  )
}
