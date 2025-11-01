import React from "react";

const CategoryBanners = () => {
  const categories = [
    {
      id: 1,
      title: "Men’s Collection",
      image:
        "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a096b22c4776772803a8_mens-category.webp",
      accent: "bg-lime-400",
    },
    {
      id: 2,
      title: "Women’s Collection",
      image:
        "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a096b22c4776772803af_women-category.webp",
      accent: "bg-black",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="relative overflow-hidden rounded-3xl group cursor-pointer"
          >
            
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-[500px] object-cover transform transition-transform duration-700 group-hover:scale-105"
            />

          
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent"></div>

           
            <div className="absolute top-10 left-10 text-white">
              <h3 className="text-4xl font-semibold mb-6 drop-shadow-md">
                {cat.title}
              </h3>
              <button className="border border-white text-white hover:bg-white hover:text-black transition-all rounded-full px-8 py-3 font-medium">
                Shop Now
              </button>
            </div>

           
            <div
              className={`absolute top-1/3 right-1/3 w-8 h-8 ${cat.accent} rotate-45`}
            ></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryBanners;
