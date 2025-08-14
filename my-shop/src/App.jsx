import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Profile from './pages/Profile.jsx'
import Checkout from './pages/Checkout.jsx'
import Favorites from './pages/Favorites.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { UserProvider } from './contexts/UserContext.jsx'
import { ProductsProvider } from './contexts/ProductsContext.jsx'

export default function App() {
  return (
    <UserProvider>
      <CartProvider>
        <ProductsProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="category/:catId" element={<Category />} />
              <Route path="product/:prodId" element={<Product />} />
              <Route path="cart" element={<Cart />} />
              <Route path="profile" element={<Profile />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </ProductsProvider>
      </CartProvider>
    </UserProvider>
  )
}
