import './App.css'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/Checkout/Checkout'
import { OrderPage } from './pages/Order'
import { TrackingPage } from './pages/Tracking'
import { NotFoundPage } from './pages/402NotFoundPage'
import { Route, Routes } from 'react-router'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage/>}/>
      <Route path="checkout" element={<CheckoutPage/>}/>
      <Route path="order" element={<OrderPage/>}/>
      <Route path="Tracking" element={<TrackingPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
  )
}

export default App
