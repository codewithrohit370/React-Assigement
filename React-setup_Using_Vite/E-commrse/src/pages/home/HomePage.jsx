import axios from 'axios'
import './HomePage.css';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { ProductGrid } from './Product-Grid';
import { Header } from '../../components/Header';


export function HomePage({ cart, fatchAppData }) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');



    useEffect(() => {

        const getHomeData = async () => {
             const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath)
            setProducts(response.data)
        }

        getHomeData();
    }, [search])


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