import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  return (
    <div 
      className="group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => setCurrentImage(1)}
      onMouseLeave={() => setCurrentImage(0)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={product.images[currentImage]}
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 tracking-wider">
            NEW
          </span>
        )}
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="text-sm font-medium tracking-wide uppercase">{product.name}</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">RS. {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              RS. {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
