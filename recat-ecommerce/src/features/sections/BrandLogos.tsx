import React from "react";

const BrandLogos = () => {
  const logos = [
    "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a09d8a46a0bd161542d7_Client%20Logo.webp",
    "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a09d8a46a0bd161542d7_Client%20Logo.webp",
    "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a09d8a46a0bd161542d7_Client%20Logo.webp",
    "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a09d8a46a0bd161542d7_Client%20Logo.webp",
    "https://cdn.prod.website-files.com/68519fc02007af8091e4b3e4/6851a09d8a46a0bd161542d7_Client%20Logo.webp",
   
    
  ];

  return (
    <section className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center items-center gap-10 px-6">
        {logos.map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt={`brand-${i}`}
            className="h-10 opacity-70 hover:opacity-100 transition-all duration-300"
          />
        ))}
      </div>
    </section>
  );
};

export default BrandLogos;
