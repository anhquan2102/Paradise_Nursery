import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Peace Lily",
        image:
          "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=80",
        description: "Elegant white blooms that purify indoor air effectively.",
        price: 18.99,
      },
      {
        name: "Spider Plant",
        image:
          "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80",
        description: "Hardy, fast-growing plant that removes toxins from air.",
        price: 12.99,
      },
      {
        name: "Snake Plant",
        image:
          "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=80",
        description:
          "Low-maintenance plant that converts CO₂ to oxygen at night.",
        price: 15.99,
      },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image:
          "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=400&q=80",
        description: "Calming fragrance known for stress relief and relaxation.",
        price: 14.99,
      },
      {
        name: "Jasmine",
        image:
          "https://images.unsplash.com/photo-1592598189613-ecb0df8b6c14?w=400&q=80",
        description:
          "Sweet-scented blooms perfect for bedrooms and living areas.",
        price: 17.99,
      },
      {
        name: "Rosemary",
        image:
          "https://images.unsplash.com/photo-1600348759200-f71da07d0f2b?w=400&q=80",
        description: "Aromatic herb great for cooking and natural fragrance.",
        price: 10.99,
      },
    ],
  },
  {
    category: "Insect Repellent Plants",
    plants: [
      {
        name: "Citronella",
        image:
          "https://images.unsplash.com/photo-1594136976312-f38a6b55daef?w=400&q=80",
        description: "Natural mosquito repellent with a fresh citrus scent.",
        price: 16.99,
      },
      {
        name: "Marigold",
        image:
          "https://images.unsplash.com/photo-1561463396-e2f78a2d57e0?w=400&q=80",
        description:
          "Bright flowers that repel mosquitoes and garden insects.",
        price: 8.99,
      },
      {
        name: "Catnip",
        image:
          "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=400&q=80",
        description: "Proven to repel mosquitoes more effectively than DEET.",
        price: 11.99,
      },
    ],
  },
  {
    category: "Medicinal Plants",
    plants: [
      {
        name: "Aloe Vera",
        image:
          "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80",
        description: "Soothing gel for burns, skin care, and digestion.",
        price: 13.99,
      },
      {
        name: "Echinacea",
        image:
          "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80",
        description: "Boosts immunity and helps fight off colds naturally.",
        price: 19.99,
      },
      {
        name: "Peppermint",
        image:
          "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&q=80",
        description: "Relieves headaches, aids digestion, and freshens breath.",
        price: 9.99,
      },
    ],
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      {
        name: "ZZ Plant",
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80",
        description: "Thrives on neglect — perfect for busy plant owners.",
        price: 22.99,
      },
      {
        name: "Pothos",
        image:
          "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400&q=80",
        description: "Trailing vine that grows in almost any condition.",
        price: 10.99,
      },
      {
        name: "Cast Iron Plant",
        image:
          "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=400&q=80",
        description:
          "Extremely tough plant that tolerates low light and neglect.",
        price: 24.99,
      },
    ],
  },
];

function ProductList({ onCartClick, cartCount }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <h1>Paradise Nursery</h1>
        <button className="cart-icon" onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>
      </nav>

      <div className="product-list-header">
        <h2>Our Plant Collection</h2>
        <p>Find the perfect plant for your home or office</p>
      </div>

      {plantCategories.map((category) => (
        <div className="category-section" key={category.category}>
          <h3>{category.category}</h3>
          <div className="products-grid">
            {category.plants.map((plant) => (
              <div className="product-card" key={plant.name}>
                <img src={plant.image} alt={plant.name} />
                <div className="product-card-info">
                  <h4>{plant.name}</h4>
                  <p>{plant.description}</p>
                  <div className="product-price">${plant.price.toFixed(2)}</div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.name)}
                  >
                    {isInCart(plant.name) ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
