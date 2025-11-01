


const ProductHeroBanner = () => {
  return (
    <section className="relative flex flex-col-reverse lg:flex-row items-center justify-between bg-[#f9fafb] overflow-hidden px-6 lg:px-20 py-16 lg:py-28">
     
      <div className="text-center lg:text-left space-y-6 max-w-xl">
        <span className="inline-block bg-lime-300 text-gray-900 text-sm lg:text-base font-semibold px-4 py-1.5 rounded-full">
          New Trend 2025
        </span>

        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
          Waves Puffer <br /> Coat Black
        </h1>

        <button className="border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all rounded-full px-8 py-3 text-lg font-medium">
          Shop Now
        </button>
      </div>

 
      <div className="relative flex justify-center lg:justify-center w-full lg:w-1/2 mb-10 lg:mb-0 lg:-translate-x-6 transform">
       
        <div className="absolute top-12 right-6 lg:right-16 w-60 h-60 bg-lime-300 rounded-full blur-3xl opacity-70"></div>

       
        <img
          src="https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a088716aed66e8280f34_hero-image.webp"
          alt="Model wearing coat"
          className="relative z-10 w-[420px] lg:w-[600px] object-cover"
        />

         </div>
      

     
      <svg
        className="absolute top-20 right-6 lg:right-16 opacity-40 hidden lg:block"
        width="200"
        height="200"
        viewBox="0 0 200 200"
      >
        <circle
          cx="100"
          cy="100"
          r="60"
          stroke="black"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="black"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="100"
          stroke="black"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </section>
  );
};

export default ProductHeroBanner;
