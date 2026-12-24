import { formateMoney } from "../../utils/money"
import { useState } from "react"
import axios from "axios"

export function CartItemDetails({ cartItem, fatchAppData }) {
    const [updateQunatityInputBox, setupdateQunatityInputBox] = useState(false)
    const [quantity , setQuantity] = useState(cartItem.quantity)

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`)
        await fatchAppData();
    }

    const updateQuantity = async () => {
        
        if (updateQunatityInputBox) {
            await axios.put(`api/cart-items/${cartItem.product.id}`,{
                quantity: quantity
            })
            await fatchAppData();

            setupdateQunatityInputBox(false);
        } else {
            setupdateQunatityInputBox(true);
        }
    };

     const updateQuantityInput = (event)=>{
        setQuantity(Number(event.target.value))
     }


    return (
        <>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    ${formateMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: {updateQunatityInputBox ? <input type="text" className="quantity-textbox" value={quantity} onChange={updateQuantityInput} onKeyDown={(event)=>{
                            if(event.key === 'Enter'){
                                updateQuantity();
                            }if(event.key === 'Escape'){
                                setQuantity(cartItem.quantity)
                                setupdateQunatityInputBox(false)
                            }
                        }} /> :<span className="quantity-label">{cartItem.quantity}</span>}
                    </span>
                    <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                        Delete
                    </span>
                </div>
            </div>
        </>

    )
}