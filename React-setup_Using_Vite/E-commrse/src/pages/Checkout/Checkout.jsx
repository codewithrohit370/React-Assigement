import './Checkout.css'
import { CheckoutSummary } from './checkout-summary'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { CheckoutHeader } from './Checkout-Header'
import { CheckoutPaymentSummary } from './checkout-payment-summary'


export function CheckoutPage({ cart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([])
    const [paymentSummary, setPaymentSummary] = useState(null)

    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            .then((response) => {
                setDeliveryOptions(response.data)
            },)

        axios.get('/api/payment-summary')
            .then((response) => {
                setPaymentSummary(response.data)
            })
    }, [])

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />

            <title>Checkout</title>

            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <CheckoutSummary deliveryOptions={deliveryOptions} cart={cart} />

                    <CheckoutPaymentSummary paymentSummary={paymentSummary}/>
                </div>
            </div>

        </>
    )
}