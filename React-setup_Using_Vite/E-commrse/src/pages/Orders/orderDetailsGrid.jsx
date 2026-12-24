import dayjs from "dayjs"
import { Link } from "react-router"
import { Fragment } from "react"
import axios from "axios"

export function OrderDetilsGrid({ order , fatchAppData }) {
    return (
        <div className="order-details-grid">
            {order.products.map((product) => {
                const addtoCart = async () => {
                    await axios.post('/api/cart-items', {
                        productId: product.product.id,
                        quantity: 1
                    })

                    await fatchAppData();
                }

                return (
                    <Fragment key={product.product.id}>
                        <div className="product-image-container">
                            <img src={product.product.image} />
                        </div>

                        <div className="product-details">
                            <div className="product-name">
                                {product.product.name}
                            </div>
                            <div className="product-delivery-date">
                                Arriving on: {dayjs(product.product.estimatedDeliveryTimeMs).format('MMMM D')}
                            </div>
                            <div className="product-quantity">
                                Quantity: {product.quantity}
                            </div>
                            <button className="buy-again-button button-primary">
                                <img className="buy-again-icon" src="images/icons/buy-again.png" />
                                <span className="buy-again-message" onClick={addtoCart}>Add to Cart</span>
                            </button>
                        </div>

                        <div className="product-actions">
                            <Link to={`/Tracking/${order.id}/${product.product.id}`}>
                                <button className="track-package-button button-secondary">
                                    Track package
                                </button>
                            </Link>
                        </div>
                    </Fragment>
                )
            })}
        </div>
    )
}