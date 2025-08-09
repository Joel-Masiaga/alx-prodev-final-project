import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { FiArrowRight } from "react-icons/fi";
import api from '../api';
import AddProduct from '../components/AddProduct';

const ProductSection = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await api.get("/api/products/");
      const formattedProducts = res.data.map((product) => ({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        originalPrice: parseFloat(product.old_price) || null,
        image: product.images?.length > 0 ? product.images[0].image : "/placeholder.jpg",
        isNew: product.condition === "new",
        rating: product.rating || 4.5, // default if backend doesn’t send
        reviews: product.reviews || 0,
        colors: product.colors?.length > 0 ? product.colors : ["#ccc"], // fallback to gray
      }));
      setProducts(formattedProducts);
      console.log(formattedProducts);
    } catch (err) {
      alert("Failed to fetch products");
      console.error(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <section className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-center md:text-left">
            <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-2">
              Featured Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Bestselling Items
            </h2>
            <p className="text-gray-600 mt-2 max-w-lg">
              Carefully curated selection of premium products loved by our customers
            </p>
          </div>
          <a
            href="/shop"
            className="mt-4 md:mt-0 inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium transition"
          >
            View all products <FiArrowRight className="mt-0.5" />
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Add Product Form */}
        <AddProduct />
      </div>
    </section>
  );
};

export default ProductSection;
