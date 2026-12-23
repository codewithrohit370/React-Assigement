import './Checkout-Header.css';
import { Link } from 'react-router'
import MobileLogo from '../../assets/images/mobile-logo.png'
import Logo from '../../assets/images/logo.png'
import CheckoutLockIcon from '../../assets/icons/checkout-lock-icon.png';

export function CheckoutHeader({cart}) {
    let totalQunantity = 0;

    cart.forEach((cartItem) => {
        totalQunantity += cartItem.quantity;
    });

    return (
        <>
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <Link to="/">
                            <img className="logo" src={Logo} />
                            <img className="mobile-logo" src={MobileLogo} />
                        </Link>
                    </div>

                    <div className="checkout-header-middle-section">
                        Checkout (<Link className="return-to-home-link"
                            to="/">{totalQunantity} items</Link>)
                    </div>

                    <div className="checkout-header-right-section">
                        <img src={CheckoutLockIcon} />
                    </div>
                </div>
            </div>
        </>
    )
}