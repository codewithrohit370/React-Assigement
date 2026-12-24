import axios from "axios";
import { useState } from "react";
import { formateMoney } from "../../utils/money";

export function Product({ product, fatchAppData }) {
    const [quantity, setQuantity] = useState(1);
    const [AddedMessage , setAddedMessage ] = useState(false)

    const postCartData = async () => {
        await axios.post('/api/cart-items', {
            productId: product.id,
            quantity: quantity
        })

        await fatchAppData();
        setAddedMessage(true)
        setTimeout(()=>{
            setAddedMessage(false)
        },2000)
    }

    const selectQuanity = (event) => {
        const selectedQuanity = Number(event.target.value);
        setQuantity(selectedQuanity);  
    }

    return (
        <div className="product-container">
            <div className="product-image-container">
                <img className="product-image"
                    src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <img className="product-rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                ${formateMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={selectQuanity}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart" style={{opacity: AddedMessage ? 1 : 0}}>
                <img src="images/icons/checkmark.png" />
                Added
            </div>

            <button className="add-to-cart-button button-primary"
                onClick={postCartData}>
                Add to Cart
            </button>


        </div>
    )
}