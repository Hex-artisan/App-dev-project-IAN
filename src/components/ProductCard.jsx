import React from "react";
import "../styles/App.css";

function ProductCard({ image, name, price, description, onBuy }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <div className="product-details">
        <h2 className="product-name">{name}</h2>
        <p className="product-price">{price}</p>
        <p className="product-description">{description}</p>
        <button className="buy-btn" onClick={onBuy}>
          🛒 Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
