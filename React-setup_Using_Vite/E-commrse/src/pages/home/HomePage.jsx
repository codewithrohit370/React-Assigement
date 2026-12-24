import axios from 'axios'
import './HomePage.css';
import { useEffect, useState } from 'react';

import { ProductGrid } from './Product-Grid';
import { Header } from '../../components/Header';


export function HomePage({ cart , fatchAppData }) {
    const [products, setProducts] = useState([]);



    useEffect(() => {

        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data)
        }

        getHomeData();
    }, [])


    return (
        <>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

            <title>E-commerse</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductGrid products={products} fatchAppData={fatchAppData} />
            </div>
        </>
    );
}