import React from "react";
import ProductCard from "./components/ProductCard";
import "./styles/App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Acrylic Paint Set",
      price: "₱550",
      description: "Vibrant colors for your creative projects.",
      image: "https://m.media-amazon.com/images/I/81Lsc+hC3qL._AC_SL1500_.jpg",
    },
    {
      id: 2,
      name: "Watercolor Brush Pack",
      price: "₱320",
      description: "High-quality brushes for smooth strokes.",
      image: "https://cdn.shopify.com/s/files/1/0047/4231/6066/products/81uJYds_RsL._AC_SL1500.jpg?v=1667383372",
    },
    {
      id: 3,
      name: "Sketchbook A4",
      price: "₱250",
      description: "Perfect for drawing, sketching, and doodling.",
      image: "https://www.artsuppliesandhome.com.au/assets/full/7427764643190.jpg?20200811133748",
    },
    {
      id: 4,
      name: "Wooden Easel Stand",
      price: "₱1,200",
      description: "Adjustable easel for painting or display.",
      image: "https://m.media-amazon.com/images/I/71RVDVXhkQL.jpg",
    },
    {
      id: 5,
      name: "Oil Pastel Set",
      price: "₱450",
      description: "Smooth and creamy pastels for blending colors.",
      image: "https://canvazo.com/cdn/shop/products/Pentel-Oil-Pastels-Sets-Pentel-1667667570.jpg?v=1667667571&width=%7Bwidth%7D",
    },
    {
      id: 6,
      name: "Calligraphy Pen Kit",
      price: "₱600",
      description: "Create beautiful lettering and designs.",
      image: "https://i5.walmartimages.com/asr/e0124266-ef3b-4b28-9349-56d9cf6ab502.b98f433f01cc1727eef274716a9670ac.jpeg?odnWidth=612&odnHeight=612&odnBg=ffffff",
    },
  ];

  const buyProduct = (name) => {
    alert(`You bought: ${name}`);
  };

  return (
    <div className="app">
      <header className="store-header">🎨 Ian Arts Mini E-Commerce Store</header>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
            onBuy={() => buyProduct(product.name)}
          />
        ))}
      </div>

      <footer className="store-footer">
        &copy; {new Date().getFullYear()} Ian Arts Mini E-Commerce Store. All
        Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
