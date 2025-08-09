const DealBanner = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm mb-3">
            Limited Time Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Summer Sale - Up to 50% Off!
          </h2>
          <p className="text-lg mb-6 max-w-lg">
            Don't miss our biggest sale of the season. Shop now before deals expire!
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="bg-white/20 p-2 rounded-lg text-center">
              <span className="text-2xl font-bold block">02</span>
              <span className="text-xs">Days</span>
            </div>
            <div className="bg-white/20 p-2 rounded-lg text-center">
              <span className="text-2xl font-bold block">14</span>
              <span className="text-xs">Hours</span>
            </div>
            <div className="bg-white/20 p-2 rounded-lg text-center">
              <span className="text-2xl font-bold block">45</span>
              <span className="text-xs">Mins</span>
            </div>
          </div>
        </div>
        <img 
          src="hero-store.png" 
          alt="Summer Sale" 
          className="max-w-xs md:max-w-sm rounded-lg shadow-xl"
        />
      </div>
    </section>
  );
};

export default DealBanner;