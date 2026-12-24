import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/Checkout/Checkout'
import { OrderPage } from './pages/Orders/Order'
import { TrackingPage } from './pages/Tracking/Tracking'
import { NotFoundPage } from './pages/PageNotFound/402NotFoundPage'
import { Route, Routes } from 'react-router'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [cart, setCart] = useState([])
  const fatchAppData = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart(response.data);

    }

  useEffect(() => {
    fatchAppData();

  }, [])


  return (
    <Routes>
      <Route index element={<HomePage cart={cart} fatchAppData={fatchAppData} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} fatchAppData={fatchAppData} />} />
      <Route path="order" element={<OrderPage cart={cart} fatchAppData={fatchAppData} />} />
      <Route path="Tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
      <Route path="*" element={<NotFoundPage cart={cart}/>} />
    </Routes>
  )
}

export default App
