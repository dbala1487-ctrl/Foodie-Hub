
import React, { useState } from "react";
import "./App.css";

function App() {
  const [category, setCategory] = useState("All");
  const [showAbout, setShowAbout] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);


  const foods = [
    // VEG ITEMS
    {
      id: 1,
      name: "Paneer Butter Masala",
      category: "Veg",
      price: 120,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
    },
    {
      id: 2,
      name: "Veg Biryani",
      category: "Veg",
      price: 150,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0"
    },
    {
      id: 3,
      name: "Masala Dosa",
      category: "Veg",
      price: 40,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      category: "Veg",
      price: 70,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
    },
    {
      id: 5,
      name: "Chole Bhature",
      category: "Veg",
      price: 50,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027"
    },
    {
      id: 6,
      name: "Veg Manchurian",
      category: "Veg",
      price: 150,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },

    // NON-VEG ITEMS
    {
      id: 7,
      name: "Chicken Biryani",
      category: "Non-Veg",
      price: 220,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c"
    },
    {
      id: 8,
      name: "Chicken Curry",
      category: "Non-Veg",
      price: 200,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 9,
      name: "Chicken 65",
      category: "Non-Veg",
      price: 180,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
    },
    {
      id: 10,
      name: "Butter Chicken",
      category: "Non-Veg",
      price: 250,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 11,
      name: "Chicken Fried Rice",
      category: "Non-Veg",
      price: 190,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
    },
    {
      id: 12,
      name: "Tandoori Chicken",
      category: "Non-Veg",
      price: 280,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0"
    }
  ];

  // Filter food items
  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter(
          (food) => food.category === category
        );

  // Add food to cart
  const addToCart = (food) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  // Remove food from cart
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Change quantity
  const changeQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + amount,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Navigate home
  const goHome = () => {
    setCategory("All");
    setShowAbout(false);
  };

  return (
    <div className="app">

      {/* Header */}
      <header>
        <h1>🍴 Foodie Hub</h1>

        <nav>
          <button onClick={goHome}>Home</button>

          <button
            onClick={() => {
              setCategory("Veg");
              setShowAbout(false);
            }}
          >
            Veg
          </button>

          <button
            onClick={() => {
              setCategory("Non-Veg");
              setShowAbout(false);
            }}
          >
            Non-Veg
          </button>

          <button
            onClick={() => setShowAbout(true)}
            

          >
            About Us
            <button onClick={() => setShowCart(!showCart)}>
  🛒 Add to Cart
</button>

          </button>
        </nav>

      </header>

      {/* About Section */}
      {showAbout ? (
        <section className="about">
          <h2>About Us</h2>

          <p>Welcome to Foodie Hub!</p>

          <p>
            Foodie Hub is an online food ordering
            application where customers can explore
            delicious vegetarian and non-vegetarian
            food items.
          </p>

          <h3>Why Choose Us?</h3>

          <p>✔ Wide variety of food</p>
          <p>✔ Easy food selection</p>
          <p>✔ Simple Add to Cart facility</p>
          <p>✔ Affordable food prices</p>

          <button onClick={goHome}>
            Back to Home
          </button>
        </section>
      ) : (
        <>
          {/* Hero Section */} {category === "All" && (

<section className="hero"> <h1>Welcome to Foodie Hub</h1> <h2>Good Food, Great Moments!</h2> <p> Discover delicious flavours and enjoy your favourite meals. Freshness and taste, delivered with love. </p>

<button onClick={() => setCategory("Veg")}>
  Explore Menu
</button>


</section> )}
          {category !== "All" && (
            <>

            {/* Food Menu */}
          <h2 className="menu-title">
            {category === "All"
              ? "Our Food Menu"
              : category + " Food Menu"}
          </h2>

          <div className="food-container" id="menu">
            {filteredFoods.map((food) => (
              <div className="food-card" key={food.id}>
                <img
                  src={food.image}
                  alt={food.name}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />

                <h3>{food.name}</h3>

                <p className="rating">
                  ⭐ {food.rating} / 5
                </p>

                <p>{food.category}</p>

                <h4>₹{food.price}</h4>

                <button onClick={() => addToCart(food)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          </>
          )}
       
       {showCart && cart.length > 0 && (
  <section className="cart">

            <h2>🛒 My Cart</h2>

            <h3>
              Total Items:{" "}
              {cart.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </h3>

            {cart.length === 0 ? (
              <p>
                Your cart is empty. Add some delicious food!
              </p>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <p>
                    {item.name} - ₹{item.price}
                  </p>

                  <button
                    onClick={() =>
                      changeQuantity(item.id, -1)
                    }
                  >
                    -
                  </button>

                  <span> {item.quantity} </span>

                  <button
                    onClick={() =>
                      changeQuantity(item.id, 1)
                    }
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                  <p>
                    Subtotal: ₹
                    {item.price * item.quantity}
                  </p>
                </div>
              ))
            )}

            <h2>Total Amount: ₹{total}</h2>
          </section>
       )}
        </>
      )}

      {/* Footer */}
      <footer>
        <p>© 2026 Foodie Hub. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
