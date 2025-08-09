import { FiShoppingCart, FiHeart, FiStar } from "react-icons/fi";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice)) * 100;

  return (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 overflow-hidden transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={`http://localhost:8000${product.image}`}
          alt={product.name}
          className={`w-full h-48 object-cover transition-transform duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              New
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discountPercentage}%
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
            onClick={() => setIsLiked(!isLiked)}
          >
            <FiHeart className={`text-lg ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
          </button>
        </div>
        
        {/* Add to Cart Button */}
        <button className={`absolute bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
          <FiShoppingCart className="text-lg" />
          Add to Cart
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-center mb-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <FiStar 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>
        
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">Ksh {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">Ksh {product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        
        {/* Color Options */}
        <div className="mt-3 flex gap-2">
          {product.colors.map((color) => (
            <div 
              key={color} 
              className="w-4 h-4 rounded-full border border-gray-200"
              style={{ backgroundColor: color === 'black' ? '#000' : color === 'white' ? '#fff' : color }}
              title={color}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;