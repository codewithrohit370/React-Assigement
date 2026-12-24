import './Order.css'
import { Header } from '../../components/Header';
import {  useEffect, useState } from 'react';
import axios from 'axios';
import { OrderGrid } from './OrderGrid';


export function OrderPage({ cart , fatchAppData }) {
    const [orderDetils, setOrderDetils] = useState([])

    useEffect(() => {
        axios.get('/api/orders?expand=products')
            .then((response) => {
                setOrderDetils(response.data)
            })
    }, [])



    return (
        <>
            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

            <title>Order</title>

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrderGrid orderDetils={orderDetils} fatchAppData={fatchAppData}/>
            </div>
        </>
    )
}