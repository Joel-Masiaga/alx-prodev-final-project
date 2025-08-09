const CategoriesSection = () => {
  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1510557880182-3d4d3cba35df?auto=format&fit=crop&w=800&q=80",
      items: 128,
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1521335629791-ce4aec67dd49?auto=format&fit=crop&w=800&q=80",
      items: 342,
    },
    {
      name: "Home & Kitchen",
      image:
        "https://images.unsplash.com/photo-1588854337221-cbfe5d37c377?auto=format&fit=crop&w=800&q=80",
      items: 215,
    },
    {
      name: "Beauty",
      image:
        "https://images.unsplash.com/photo-1600180758890-6c7fdde8f188?auto=format&fit=crop&w=800&q=80",
      items: 178,
    },
  ];

  const slugify = (text) =>
    text.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <a
              href={`/category/${slugify(category.name)}`}
              key={category.name}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              aria-label={`Browse ${category.name} category`}
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold text-white">{category.name}</h3>
                <p className="text-gray-200 text-sm">{category.items} items</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
