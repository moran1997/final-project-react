import { createContext, useContext, useEffect, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage('cartItems', [])

  function addToCart(product) {
    setCartItems(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCartItems(prev => prev.filter(p => p.id !== productId))
  }

  function changeQty(productId, delta) {
    setCartItems(prev => prev.map(p => p.id === productId ? { ...p, qty: Math.max(1, p.qty + delta) } : p))
  }

  function clearCart() { setCartItems([]) }

  const value = { cartItems, addToCart, removeFromCart, changeQty, clearCart }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() { return useContext(CartContext) }
