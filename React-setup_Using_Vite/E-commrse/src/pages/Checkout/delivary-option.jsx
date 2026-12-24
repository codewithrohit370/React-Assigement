import { formateMoney } from "../../utils/money";
import dayjs from "dayjs";
import axios from "axios";

export function DeliveryOption({ deliveryOptions, cartItem , fatchAppData }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {

                let priceString = 'FREE Shipping';

                if (deliveryOption.priceCents > 0) {
                    priceString = `$${formateMoney(deliveryOption.priceCents)} - Shipping`;
                }

                const updateDelivaryOption = async () =>{
                    await axios.put(`/api/cart-items/${cartItem.productId}` , {
                        deliveryOptionId : deliveryOption.id
                    })

                    await fatchAppData();

                }

                return (
                    <div key={deliveryOption.id} className="delivery-option" onClick={updateDelivaryOption}>
                        <input type="radio"
                            checked={deliveryOption.id === cartItem.deliveryOptionId}
                            onChange={()=>{}}
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {priceString}
                            </div>
                        </div>
                    </div>
                )
            })}

        </div>
    )
}