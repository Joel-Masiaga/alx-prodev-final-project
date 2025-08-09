import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Logo & Description */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
            Duka<span className="text-white">+</span>
          </h2>
          <p className="text-sm mt-3 text-gray-400">
            Your favorite online store for unbeatable deals and trendsetting products. We bring the store to your screen with fast delivery and excellent service.
          </p>
          
          {/* Social Media */}
          <div className="mt-6 flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-blue-600 transition flex items-center justify-center">
              <FiFacebook className="text-gray-300 hover:text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-blue-400 transition flex items-center justify-center">
              <FiTwitter className="text-gray-300 hover:text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-pink-600 transition flex items-center justify-center">
              <FiInstagram className="text-gray-300 hover:text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 hover:bg-blue-700 transition flex items-center justify-center">
              <FiLinkedin className="text-gray-300 hover:text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Customer Service</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                Track Order
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Contact Us</h3>
          <ul className="space-y-3 text-gray-400 text-sm mb-6">
            <li className="flex items-start gap-2">
              <FiMapPin className="mt-0.5 flex-shrink-0" />
              <span>123 Business Ave, Nairobi, Kenya</span>
            </li>
            <li className="flex items-center gap-2">
              <FiMail />
              <span>support@dukaplus.com</span>
            </li>
            <li className="flex items-center gap-2">
              <FiPhone />
              <span>+254 700 123 456</span>
            </li>
          </ul>
          
          <h3 className="font-bold text-lg mb-3 text-white">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-3">Subscribe for exclusive offers and updates.</p>
          <form className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-md bg-gray-800 border border-gray-700 text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition text-white px-4 py-2 rounded-md text-sm font-semibold shadow-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left text-sm text-gray-400 mb-3 md:mb-0">
            © {new Date().getFullYear()} Duka+. All rights reserved.
          </div>
          <div className="flex gap-4">
            <img src="/payment-methods/visa.svg" alt="Visa" className="h-6" />
            <img src="/payment-methods/mastercard.svg" alt="Mastercard" className="h-6" />
            <img src="/payment-methods/mpesa.svg" alt="M-Pesa" className="h-6" />
            <img src="/payment-methods/paypal.svg" alt="PayPal" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;