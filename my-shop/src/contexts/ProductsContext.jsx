import { createContext, useContext, useEffect, useState } from 'react'

export const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAll() {
      try {
        const p = await fetch('/src/data/products.json').then(r => r.json())
        const c = await fetch('/src/data/categories.json').then(r => r.json())
        setProducts(p)
        setCategories(c)
      } catch (e) {
        console.error('Failed loading data', e)
      } finally {
        setLoading(false)
      }
    }
    loadAll()
  }, [])

  return (
    <ProductsContext.Provider value={{ products, categories, loading }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() { return useContext(ProductsContext) }
