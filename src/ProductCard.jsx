import React from 'react'

function ProductCard({
  products,
  addToCart,
  setSelectedProduct
}) {

  return (

    <div className="container">

      {
        products.length > 0 ? (

          products.map((item, index) => {

            return (

              <div className="card" key={index}>

                <img
                  src={item.image}
                  alt=""
                  className="image"
                  onClick={() => setSelectedProduct(item)}
                />

                <h3>{item.name}</h3>

<p>{item.desc}</p>


                <h4>₹ {item.price}</h4>

                <button
                  onClick={() => addToCart(item)}
                >
                  Add To Cart
                </button>

              </div>

            )

          })

        ) : (

          <h2 className="no-products">
            No Products Found
          </h2>

        )
      }

    </div>

  )
}

export default ProductCard