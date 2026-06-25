
import React from 'react'

import { Link } from 'react-router-dom'

function Navbar({ cart, setSelectedCategory }) {

    return (

        <div className="navbar">

            <h1 className="logo">
                TrendCart
            </h1>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                <Link
                    to="/products"
                    onClick={() => setSelectedCategory("all")}
                >
                    Products
                </Link>

                <Link to="/about">
                    About
                </Link>

                <Link to="/cart">
                    Cart ({cart})
                </Link>

            </div>

        </div>

    )
}

export default Navbar