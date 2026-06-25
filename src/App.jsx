import { useState } from 'react'
import './App.css'

import {
  Routes,
  Route,
  useNavigate
} from 'react-router-dom'

import Navbar from './Navbar'
import ProductCard from './ProductCard'
import Cart from './Cart'

function App() {

const [cart, setCart] = useState([])
const [history, setHistory] = useState([])


  const navigate = useNavigate()

  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState(null)

  const products = [


    {
      name: "Laptop",
      price: 54999,
      desc: "Gaming laptop",
      image: "/laptop.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Phone",
      price: 25999,
      desc: "Latest smartphone",
      image: "/phone.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Airpods",
      price: 2499,
      desc: "Bluetooth earbuds",
      image: "/airpods.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Speaker",
      price: 2999,
      desc: "Bluetooth speaker",
      image: "/speaker.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Headphone",
      price: 3499,
      desc: "Noise cancelling",
      image: "/headphone.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Keyboard",
      price: 1499,
      desc: "Mechanical keyboard",
      image: "/keyboard.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Mouse",
      price: 899,
      desc: "Wireless mouse",
      image: "/mouse.jpg",
      category: "electronics",
      rating: "⭐⭐⭐⭐⭐"
    },

    // FASHION

    {
      name: "Shoes",
      price: 2999,
      desc: "Running shoes",
      image: "/shoes.jpg",
      category: "fashion",
      rating: "⭐⭐⭐"
    },

    {
      name: "Hoodie",
      price: 1499,
      desc: "Casual hoodie",
      image: "/hoodie.jpg",
      category: "fashion",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Jacket",
      price: 2499,
      desc: "Winter jacket",
      image: "/jacket.jpg",
      category: "fashion",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Cap",
      price: 599,
      desc: "Stylish cap",
      image: "/cap.png",
      category: "fashion",
      rating: "⭐⭐⭐"
    },

    {
      name: "Bag",
      price: 1899,
      desc: "Travel backpack",
      image: "/bag.jpg",
      category: "fashion",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Perfume",
      price: 999,
      desc: "Luxury perfume",
      image: "/perfume.jpg",
      category: "fashion",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Lamp",
      price: 999,
      desc: "Modern lamp",
      image: "/lamp.jpg",
      category: "home",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Desk",
      price: 7999,
      desc: "Wooden desk",
      image: "/desk.jpg",
      category: "home",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Clock",
      price: 1299,
      desc: "Wall clock",
      image: "/clock.jpg",
      category: "home",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Bedsheet",
      price: 999,
      desc: "Cotton bedsheet",
      image: "/bedsheet.jpg",
      category: "home",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Cushion",
      price: 699,
      desc: "Soft cushion",
      image: "/cushion.png",
      category: "home",
      rating: "⭐⭐⭐⭐⭐"
    },

    // FOOD

    {
      name: "Burger",
      price: 199,
      desc: "Cheese burger",
      image: "/burger.jpg",
      category: "food",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Pizza",
      price: 499,
      desc: "Cheese pizza",
      image: "/pizza.jpg",
      category: "food",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Juice",
      price: 99,
      desc: "Fresh juice",
      image: "/juice.jpg",
      category: "food",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Coffee",
      price: 149,
      desc: "Cold coffee",
      image: "/coffee.jpg",
      category: "food",
      rating: "⭐⭐⭐⭐"
    },


    {
      name: "Controller",
      price: 4999,
      desc: "Gaming controller",
      image: "/controller.jpg",
      category: "gaming",
      rating: "⭐⭐⭐⭐"
    },

    {
      name: "Gaming Keyboard",
      price: 3999,
      desc: "RGB keyboard",
      image: "/gamingkeyboard.jpg",
      category: "gaming",
      rating: "⭐⭐⭐⭐⭐"
    },

    {
      name: "Gaming Mouse",
      price: 2499,
      desc: "RGB mouse",
      image: "/gamingmouse.jpg",
      category: "gaming",
      rating: "⭐⭐⭐⭐"
    }

  ]

  const trendingProducts = products.slice(0, 8)

  function addToCart(product) {
    setCart([...cart, product])
    alert(product.name + " added to cart")
  }

  const filteredProducts = products.filter((item) => {

    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase())

    const matchCategory =
      selectedCategory === "all" ||
      item.category === selectedCategory

    return matchSearch && matchCategory
  })

  return (

    <>


<Navbar
  cart={cart.length}
  setSelectedCategory={setSelectedCategory}
/>
      {
        selectedProduct ? (

          <div className="product-detail">

            <img src={selectedProduct.image} alt="" />

            <h1>{selectedProduct.name}</h1>

<p>{selectedProduct.desc}</p>


<h3>{selectedProduct.rating}</h3>


            <h2>₹ {selectedProduct.price}</h2>

            <button
              onClick={() => addToCart(selectedProduct)}
            >
              Add To Cart
            </button>

            <br /><br />

            <button
              onClick={() => setSelectedProduct(null)}
            >
              Back
            </button>

          </div>

        ) : (

          <Routes>

            <Route path="/" element={

              <>

                <div className="hero">

                  <h1>
                    Shop Smarter, Live Better
                  </h1>

                  <p>
                    Best deals on electronics, fashion & lifestyle
                  </p>

                </div>

                <div className="categories">

                  <div
                    className="category"
                    onClick={() => {
                      setSelectedCategory("electronics")
                      navigate("/products")
                    }}
                  >
                    <img src="/phone.jpg" alt="" />
                    <p>Electronics</p>
                  </div>

                  <div
                    className="category"
                    onClick={() => {
                      setSelectedCategory("fashion")
                      navigate("/products")
                    }}
                  >
                    <img src="/shoes.jpg" alt="" />
                    <p>Fashion</p>
                  </div>

                  <div
                    className="category"
                    onClick={() => {
                      setSelectedCategory("gaming")
                      navigate("/products")
                    }}
                  >
                    <img src="/controller.jpg" alt="" />
                    <p>Gaming</p>
                  </div>

                  <div
                    className="category"
                    onClick={() => {
                      setSelectedCategory("home")
                      navigate("/products")
                    }}
                  >
                    <img src="/lamp.jpg" alt="" />
                    <p>Home</p>
                  </div>

                  <div
                    className="category"
                    onClick={() => {
                      setSelectedCategory("food")
                      navigate("/products")
                    }}
                  >
                    <img src="/burger.jpg" alt="" />
                    <p>Food</p>
                  </div>

                </div>

                <h1 className="section-title">
                  🔥 Trending Products
                </h1>

                <ProductCard
                  products={trendingProducts}
                  addToCart={addToCart}
                  setSelectedProduct={setSelectedProduct}
                />

              </>

            } />

            <Route path="/products" element={

              <>

            
<h1 className="section-title">

  {
    selectedCategory === "all"
      ? "All Products"
      : selectedCategory.charAt(0).toUpperCase() +
        selectedCategory.slice(1) + " Products"
  }

</h1>



                <div className="search-box">

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                </div>

                <ProductCard
                  products={filteredProducts}
                  addToCart={addToCart}
                  setSelectedProduct={setSelectedProduct}
                />

              </>

            } />

            <Route path="/about" element={

              <div className="about-page">

                <h1>About TrendCart</h1>

                <p>
                  TrendCart is your modern shopping destination.
                </p>

              </div>

            } />


    
<Route path="/cart" element={

  <Cart
    cart={cart}
    setCart={setCart}
    history={history}
    setHistory={setHistory}
  />

} />


          </Routes>
        )
      }

    </>
  )
}

export default App
