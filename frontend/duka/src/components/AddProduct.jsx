import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const AddProduct = () => {
  const [images, setImages] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [condition, setCondition] = useState("new");
  const [stockQuantity, setStockQuantity] = useState(0);
  const [sku, setSku] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          api.get("/api/categories/"),
          api.get("/api/brands/")
        ]);
        setCategories(catRes.data);
        setBrands(brandRes.data);
      } catch (error) {
        alert("Failed to load categories or brands.");
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const AddProductInfo = async () => {
    const formField = new FormData();

    formField.append("name", name);
    formField.append("price", price);
    formField.append("old_price", oldPrice);
    formField.append("description", description);
    formField.append("category", category);
    if (brand) formField.append("brand", brand);
    formField.append("condition", condition);
    formField.append("stock_quantity", stockQuantity);
    formField.append("sku", sku);
    formField.append("is_featured", isFeatured);
    formField.append("is_active", isActive);

    images.forEach((image) => {
      formField.append("images", image);
    });

    try {
      const response = await api.post("/api/products/create/", formField, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 201) {
        alert("Product added successfully");
        navigate("/");
      } else {
        alert("Failed to add product");
      }
    } catch (err) {
      alert(JSON.stringify(err.response?.data || "An error occurred"));
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-16 p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Product Name *</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">SKU *</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Description *</label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Product Images *</label>
            <label className="flex flex-col w-full border-2 border-dashed rounded-lg hover:bg-gray-50 transition cursor-pointer p-4 relative">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="pt-1 text-sm tracking-wider text-gray-400">
                  {images.length > 0 ? `${images.length} file(s) selected` : "Upload product images"}
                </p>
              </div>
              <input
                type="file"
                className="opacity-0 absolute inset-0"
                multiple
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Current Price *</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Original Price</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          {/* Category Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Category *</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">-- Select Category --</option>
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))
              ) : (
                <option disabled>Loading categories...</option>
              )}
            </select>
          </div>

          {/* Brand Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            >
              <option value="">-- Select Brand (optional) --</option>
              {brands.length > 0 ? (
                brands.map((br) => (
                  <option key={br.id} value={br.id}>
                    {br.name}
                  </option>
                ))
              ) : (
                <option disabled>Loading brands...</option>
              )}
            </select>
          </div>

          {/* Condition Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Condition *</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              required
            >
              <option value="new">New</option>
              <option value="refurbished">Refurbished</option>
              <option value="used">Used</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Stock Quantity *</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
              min="0"
              required
            />
          </div>

          {/* Checkboxes */}
          <div className="space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isFeatured"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-700">
                Feature this product
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <label htmlFor="isActive" className="ml-2 block text-sm text-gray-700">
                Product is active
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8">
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition"
          onClick={AddProductInfo}
        >
          Add Product
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
