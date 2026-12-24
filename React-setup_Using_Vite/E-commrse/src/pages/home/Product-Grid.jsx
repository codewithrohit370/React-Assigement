import { Product } from "./product"

export function ProductGrid({ products, fatchAppData }) {



    return (
        <div className="products-grid">
            {products.map((product) => {
                return (

                    <Product key={product.id} fatchAppData={fatchAppData} product={product} />

                )
            })}

        </div>
    )
}