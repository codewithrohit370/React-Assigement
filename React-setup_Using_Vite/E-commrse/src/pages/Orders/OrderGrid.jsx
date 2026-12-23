import { OrderHeader } from "./orderHeader";
import { OrderDetilsGrid } from "./orderDetailsGrid";

export function OrderGrid({orderDetils}) {
    return (
        <div className="orders-grid">
            {orderDetils.map((order) => {
                return (
                    <div key={order.id} className="order-container">

                       <OrderHeader order={order}/>

                        <OrderDetilsGrid order={order}/>
                    </div>
                )
            })}
        </div>
    )
}