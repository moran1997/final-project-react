import { useParams } from 'react-router-dom'
import { useProducts } from '../contexts/ProductsContext.jsx'
import ProductCard from '../components/product/ProductCard.jsx'

export default function Category(){
  const { catId } = useParams()
  const { products, categories, loading } = useProducts()

  if (loading) return <div>טוען...</div>

  const cat = categories.find(c => String(c.id) === String(catId))
  const list = products.filter(p => String(p.categoryId) === String(catId))

  return (
    <div className="vstack gap-3">
      <h1 className="h4">קטגוריה: {cat ? cat.name : catId}</h1>
      {list.length===0 ? <div className="alert alert-info">אין מוצרים בקטגוריה זו.</div> :
        <div className="row g-3">
          {list.map(p => (
            <div key={p.id} className="col-12 col-md-6 col-lg-3">
              <ProductCard product={p} />
            </div>
          ))}
        </div>}
    </div>
  )
}
