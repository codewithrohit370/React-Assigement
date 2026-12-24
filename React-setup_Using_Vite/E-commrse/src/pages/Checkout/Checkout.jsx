import './Checkout.css'
import { CheckoutSummary } from './checkout-summary'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { CheckoutHeader } from './Checkout-Header'
import { CheckoutPaymentSummary } from './checkout-payment-summary'


export function CheckoutPage({ cart, fatchAppData }) {
    const [deliveryOptions, setDeliveryOptions] = useState([])
    const [paymentSummary, setPaymentSummary] = useState(null)

    useEffect(() => {
        const FatchCheckoutData = async () => {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data)


        }

        FatchCheckoutData();
    }, [cart])

    useEffect(() => {
        const fatchpaymentData = async ()=>{
         const response = await axios.get('/api/payment-summary')
        setPaymentSummary(response.data)
        }
        fatchpaymentData();
        
    }, [cart])

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />

            <title>Checkout</title>

            <CheckoutHeader cart={cart} />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <CheckoutSummary deliveryOptions={deliveryOptions} cart={cart} fatchAppData={fatchAppData} />

                    <CheckoutPaymentSummary paymentSummary={paymentSummary} fatchAppData={fatchAppData} />
                </div>
            </div>

        </>
    )
}