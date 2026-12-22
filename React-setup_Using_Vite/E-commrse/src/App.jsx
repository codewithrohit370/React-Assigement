import './App.css'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/Checkout/Checkout'
import { OrderPage } from './pages/Order'
import { TrackingPage } from './pages/Tracking'
import { NotFoundPage } from './pages/402NotFoundPage'
import { Route, Routes } from 'react-router'
import { useEffect , useState} from 'react'
import axios from 'axios'

function App() {

  const [cart, setCart] = useState([])

  useEffect(() => {
    axios.get('/api/cart-items?expand=product')
      .then((response) => {
        setCart(response.data);
      })
  }, [])


  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="order" element={<OrderPage cart={cart}/>} />
      <Route path="Tracking" element={<TrackingPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
