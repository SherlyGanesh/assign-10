import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  return (
    // Grid layout for product cards
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {/* Loop through products and render ProductCard for each */}
      {products.map((product) => (
        <ProductCard 
          key={product.id}          // unique key for each card
          product={product}         // pass product data
          onAddToCart={onAddToCart} // pass handler for Add to Cart
        />
      ))}
    </div>
  );
}

export default ProductList;
