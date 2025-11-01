import React from "react";
import { Truck, CheckCircle2, PhoneCall, CreditCard } from "lucide-react";

const ServiceFeatures = () => {
  const features = [
    {
      icon: <Truck size={40} className="text-gray-900" />,
      title: "Free Shipping",
      description: "Free Shipping for orders over $90",
    },
    {
      icon: <CheckCircle2 size={40} className="text-gray-900" />,
      title: "Money Back guarantee",
      description: "100% money back guarantee",
    },
    {
      icon: <PhoneCall size={40} className="text-gray-900" />,
      title: "24/7 online support",
      description: "24 hours a day, 7 days a week",
    },
    {
      icon: <CreditCard size={40} className="text-gray-900" />,
      title: "Flexible Payment",
      description: "Pay with Multiple Credit Cards",
    },
  ];

  return (
    <section className="bg-white border-t border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="flex-shrink-0 relative">
              <div className="absolute -z-10 w-10 h-10 bg-lime-200 rounded-full blur-md opacity-70 top-1 left-1"></div>
              {item.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 border-b border-gray-100"></div>
    </section>
  );
};

export default ServiceFeatures;
