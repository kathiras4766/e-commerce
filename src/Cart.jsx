import React from 'react'

function Cart({
    cart,
    setCart,
    history,
    setHistory
}) {
    const [showHistory, setShowHistory] = React.useState(false)
    const total = cart.reduce((sum, item) => {
        return sum + item.price
    }, 0)

    function confirmOrder() {
        if(cart.length === 0){
            alert("Cart is empty")
            return
        }
        // SAVE ORDER HISTORY
        setHistory([...history, ...cart])
        alert("Order Successful ✅")
        setCart([])
    }

    return (

        <div className="cart-container">

            <h1>
                Shopping Cart
            </h1>

            {
                cart.length > 0 ? (

                    cart.map((item, index) => (

                        <div
                            className="cart-card"
                            key={index}
                        >

                            <img
                                src={item.image}
                                alt=""
                                className="cart-image"
                            />

                            <div>

                                <h3>{item.name}</h3>

                                <p>{item.desc}</p>

                                <h4>
                                    ₹ {item.price}
                                </h4>

                            </div>

                        </div>

                    ))

                ) : (

                    <h2>
                        Your Cart Is Empty
                    </h2>

                )
            }

            <h2>
                Total Amount : ₹ {total}
            </h2>

            <button onClick={confirmOrder}>
                Confirm Order
            </button>

            <button
                onClick={() => setShowHistory(!showHistory)}
                style={{
                    marginLeft: "10px"
                }}
            >

                {
                    showHistory
                    ? "Hide History"
                    : "Order History"
                }

            </button>

            {
                showHistory && (

                    <>

                        <h1 style={{
                            marginTop:"40px"
                        }}>
                            Order History
                        </h1>

                        {
                            history.length > 0 ? (

                                history.map((item, index) => (

                                    <div
                                        className="cart-card"
                                        key={index}
                                    >

                                        <img
                                            src={item.image}
                                            alt=""
                                            className="cart-image"
                                        />

                                        <div>

                                            <h3>
                                                {item.name}
                                            </h3>

                                            <p>
                                                {item.desc}
                                            </p>

                                            <h4>
                                                ₹ {item.price}
                                            </h4>

                                        </div>

                                    </div>

                                ))

                            ) : (

                                <h2>
                                    No Orders Yet
                                </h2>

                            )
                        }

                    </>

                )
            }

        </div>

    )
}

export default Cart
