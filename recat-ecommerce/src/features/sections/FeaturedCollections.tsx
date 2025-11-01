import React from "react";
import { ShoppingBag } from "lucide-react";

const FeaturedCollections = () => {
  const products = [
    {
      id: 1,
      title: "Fleece Jacket-Charcoal",
      price: 68,
      oldPrice: 98,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33633ae460ef1af58e4_6825f7983a313add9546d2cc_Fleece%2520Jacket-Charcoal.webp",
    },
    {
      id: 2,
      title: "Moda Stripe Blouse",
      price: 70,
      oldPrice: 85,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33633ae460ef1af58de_6825f5e1c34cff2e195bde91_moda-stripe-blouse.webp",
    },
    {
      id: 3,
      title: "Striped Cotton T-shirt-Olive",
      price: 80,
      oldPrice: null,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33633ae460ef1af58c2_6825f3d45bdaf561e60fa012_striped-cotton-t-shirt-olive.webp",
    },
    {
      id: 4,
      title: "Leather Jacket-Brown",
      price: 80,
      oldPrice: null,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33633ae460ef1af58c5_6825f913c1d99f2d46748742_Leather%2520Jacket-Brown.webp",
    },
    {
      id: 5,
      title: "Wide Leg Pant-Khaki",
      price: 70,
      oldPrice: 85,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33433ae460ef1af589e_6825fb2dbde760ce8b9d6da6_Pant-Khaki.webp",
    },
    {
      id: 6,
      title: "Moda Favodona Coated Jacket",
      price: 68,
      oldPrice: 98,
      image:
        "https://cdn.prod.website-files.com/6851a0c497a80b8bd19281ea/6851a33333ae460ef1af5896_68258b2d347052bb1b65831f_moda-coated-jacket.webp",
    },
  ];

  return (
    <section className="bg-white py-20">
      
      <div className="text-center mb-12">
        <span className="inline-block bg-lime-300 text-gray-900 text-sm font-semibold px-4 py-1 rounded-full mb-4">
          Top sale on this week
        </span>
        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
          Featured Collections
        </h2>
      </div>

   
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm transition-all duration-300"
          >
           
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[400px] object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-gray-900">
                    ${product.price}.00 USD
                  </span>
                  {product.oldPrice && (
                    <span className="text-gray-400 line-through text-base">
                      ${product.oldPrice}.00 USD
                    </span>
                  )}
                </div>
              </div>

              <button className="p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white transition-all">
                <ShoppingBag size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      
      <div className="text-center mt-16">
        <button className="border border-gray-900 text-gray-900 hover:bg-black hover:text-white transition-all rounded-full px-10 py-3 text-lg font-medium">
          View All
        </button>
      </div>
    </section>
  );
};

export default FeaturedCollections;
