import { useState, useMemo } from 'react'
import ProductCard from '../components/product/ProductCard.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { useProducts } from '../contexts/ProductsContext.jsx'

export default function Favorites(){
  const [favorites, setFavorites] = useLocalStorage('favorites', [])
  const { products } = useProducts()

  const favProducts = useMemo(()=>products.filter(p => favorites.includes(p.id)), [products, favorites])

  if (favProducts.length===0) return <div className="alert alert-secondary">אין מועדפים עדיין.</div>

  return (
    <div className="row g-3">
      {favProducts.map(p => (
        <div key={p.id} className="col-12 col-md-6 col-lg-3">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}
