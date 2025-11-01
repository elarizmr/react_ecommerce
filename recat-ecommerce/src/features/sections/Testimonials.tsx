import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Brooklyn",
      title: "I Love This Store",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nisi ipsum, porttitor ut massa sit amet, pharetra ultricies tortor. Nam hendrerit aliquam nisl, at maximus enim rhoncus ac. Fusce sed leo porttitor, finibus lacus sed, fringilla nunc.",
      image:
        "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a0992f09b6a190d6b286_user-img.webp",
      rating: 4,
    },
    {
      id: 2,
      name: "Simmons",
      title: "Amazing Products",
      text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nisi ipsum, porttitor ut massa sit amet, pharetra ultricies tortor. Nam hendrerit aliquam nisl, at maximus enim rhoncus ac. Fusce sed leo porttitor, finibus lacus sed, fringilla nunc.”",
      image:
        "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a0992f09b6a190d6b286_user-img.webp",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);
  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[index];

  return (
    <section className="bg-white py-20">
    
      <div className="text-center mb-14">
        <span className="inline-block bg-lime-300 text-gray-900 text-sm font-semibold px-4 py-1 rounded-full mb-4">
          Testimonials
        </span>
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
          What People Are Saying
        </h2>
      </div>

  
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 px-6">
      
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={current.image}
            alt={current.name}
            className="w-[400px] h-[400px] object-cover rounded-3xl shadow-md"
          />
        </div>

      
        <div className="w-full lg:w-1/2 relative flex flex-col justify-between h-full">
          <div>
           
            <div className="flex gap-2 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={24}
                  className={
                    i < current.rating
                      ? "text-lime-400 fill-lime-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              “{current.title}”
            </h3>
            <p className="text-gray-500 leading-relaxed mb-10">
              {current.text}
            </p>

            <div>
              <h4 className="text-xl font-semibold text-gray-900">
                {current.name}
              </h4>
              <p className="text-gray-400 text-sm mt-1">
                Lorem ipsum dolor sit amet
              </p>
            </div>
          </div>

          
          <div className="flex justify-end gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
