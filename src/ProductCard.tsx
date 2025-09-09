import React from "react";

type ProductCardProps = {
  name: string;
  price: number;
  inStock: boolean;
};

const ProductCard: React.FC<ProductCardProps> = ({ name, price, inStock }) => {
  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p className="price">Price: ${price}</p>
      <p className={`status ${inStock ? "in" : "out"}`}>
        Status: {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
};

export default ProductCard;
