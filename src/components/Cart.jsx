
import React from 'react'
import './Cart.css'

function Cart({ cart, setcart }) {

    function removeitems(id) {
        setcart(cart.filter(x => x.id !== id));
    }

    function increase(id) {
        setcart(cart.map(x =>
            x.id === id
                ? { ...x, quantity: (x.quantity ?? 1) + 1 }
                : x
        ));
    }

    function decrease(id) {
        setcart(cart.map(x =>
            x.id === id && (x.quantity ?? 1) > 1
                ? { ...x, quantity: (x.quantity ?? 1) - 1 }
                : x
        ));
    }

    // Total quantity of all products
    const totalItems = cart.reduce(
        (sum, x) => sum + (x.quantity ?? 1), 0
    );

    // Total price of all products
    const subtotal = cart.reduce(
        (sum, x) => sum + Number(x.price) * (x.quantity ?? 1), 0
    );

    const delivery = 0;
    const grandtotal = subtotal + delivery;

    if (cart.length === 0) {
        return (
            <h1 className="empty-cart">
                Oops! Cart is empty 🤕, explore items to add
            </h1>
        )
    }

    return (
        <div className="cart-page">

            <h1 className="cart-heading">My Shopping Cart 🛒</h1>

            <p className="cart-subheading">
                Freshly baked happiness, just for you!
            </p>

            <div className="cart-layout">

                {/* LEFT SIDE - PRODUCTS */}

                <div className="cart-products">

                    {cart.map((x) => (

                        <div className="cart-card" key={x.id}>

                            <img
                                className="cart-image"
                                src={x.image}
                                alt={x.name}
                            />

                            <div className="cart-details">

                                <h3>{x.name}</h3>

                                <p className="description">
                                    {x.description}
                                </p>

                                <p className="cart-price">
                                    ₹{x.price}
                                </p>

                                <div className="cart-actions">

                                    <button
                                        onClick={() => decrease(x.id)}
                                        disabled={(x.quantity ?? 1) === 1}
                                    >
                                        -
                                    </button>

                                    <span>{x.quantity ?? 1}</span>

                                    <button onClick={() => increase(x.id)}>
                                        +
                                    </button>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeitems(x.id)}
                                    >
                                        🗑 Remove
                                    </button>

                                </div>

                            </div>

                            <h3 className="item-total">
                                ₹{Number(x.price) * (x.quantity ?? 1)}
                            </h3>

                        </div>

                    ))}

                </div>

                {/* RIGHT SIDE - ORDER SUMMARY */}

                <div className="order-summary">

                    <h2>Order Summary</h2>

                    <div className="summary-row">
                        <span>Total Items</span>
                        <strong>{totalItems}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <strong>₹{subtotal}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Delivery</span>
                        <strong>Free</strong>
                    </div>

                    <hr />

                    <div className="summary-total">
                        <strong>Total Amount</strong>
                        <strong>₹{grandtotal}</strong>
                    </div>

                    <button className="pay-btn">
                        Proceed to Pay 💳
                    </button>

                    <p className="thankyou">
                        ♡ Thank you for shopping with us!
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Cart;
