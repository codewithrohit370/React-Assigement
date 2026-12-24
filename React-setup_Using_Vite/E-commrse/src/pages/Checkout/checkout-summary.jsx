import { DeliveryOption } from './delivary-option';
import { CartItemDetails } from './CartItemDetails';
import { DeliveryDate } from './DeliveryDate';


export function CheckoutSummary({cart , deliveryOptions , fatchAppData}) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {

               

                return (
                    <div key={cartItem.productId} className="cart-item-container">
                        <DeliveryDate cartItem={cartItem} deliveryOptions={deliveryOptions}/>

                        <div className="cart-item-details-grid">
                            <CartItemDetails cartItem={cartItem} fatchAppData={fatchAppData}/>

                           <DeliveryOption deliveryOptions={deliveryOptions} cartItem={cartItem} fatchAppData={fatchAppData}/>
                        </div>
                    </div>
                )
            })}



        </div>
    )
}