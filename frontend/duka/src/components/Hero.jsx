import { FiShoppingBag, FiArrowRight } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16 px-6 md:px-12 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-blue-100 opacity-30 -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-purple-100 opacity-20 translate-x-32 translate-y-32"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative z-10">
        {/* Text Content */}
        <div className="text-center md:text-left max-w-xl">
          <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            New Collection 2024
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
            Premium Products <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-transparent bg-clip-text block">At Affordable Prices</span>
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover the best deals on electronics, fashion, groceries and more. Quality you can trust at prices you'll love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/shop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <FiShoppingBag className="text-lg" />
              Shop Now
            </a>
            <a
              href="/deals"
              className="inline-flex items-center gap-2 bg-white text-gray-800 border border-gray-200 hover:border-gray-300 px-6 py-3 rounded-full font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-300"
            >
              View Deals
              <FiArrowRight className="text-lg" />
            </a>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="text-sm text-gray-600">Free Shipping</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span className="text-sm text-gray-600">24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2 relative">
          <div className="relative">
            <img
              src="hero-store.png"
              alt="Shopping illustration"
              className="rounded-3xl shadow-xl object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-semibold text-gray-800">50% OFF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;