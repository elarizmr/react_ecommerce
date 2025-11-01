import React from "react";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
       
        <div className="lg:col-span-2">
          
          

          
          <p className="text-gray-700 mb-6 max-w-sm">
            Sign up today and get $20 off your first order.
          </p>

        
          <div className="relative mb-6">
            <input
              type="email"
              placeholder="Enter your email..."
              className="w-full rounded-full bg-gray-50 py-3 px-5 pr-10 text-gray-700 border border-transparent focus:border-lime-400 focus:ring-2 focus:ring-lime-100 outline-none transition-all"
            />
            <ArrowRight
              size={20}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>

       
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Collection</h4>
          <ul className="space-y-2 text-gray-500">
            <li>Jackets</li>
            <li>Men</li>
            <li>Pants</li>
            <li>T-shirts</li>
            <li>Women</li>
          </ul>
        </div>

       
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
          <ul className="space-y-2 text-gray-500">
            <li>Shop</li>
            <li>Contact Us</li>
            <li>Coming Soon</li>
            <li>FAQ & Help</li>
          </ul>
        </div>

       
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">
            Exclusive Services
          </h4>
          <ul className="space-y-3 text-gray-500">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-lime-500" /> +1 666 8888
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-lime-500" /> help@archi.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-lime-500" />
              <span>
                2972 Westheimer Rd.
                <br />
                Santa Ana, Illinois 85486
              </span>
            </li>
          </ul>
        </div>
      </div>

     
      <div className="max-w-7xl mx-auto mt-16 border-t border-gray-100 pt-8 flex flex-col lg:flex-row justify-between items-center text-sm text-gray-500 px-6">
        <p>
          © 2025 <span className="font-medium text-gray-700">Archi</span>. All
          Rights Reserved.
        </p>
        <div className="flex gap-8 mt-4 lg:mt-0">
          <span className="hover:text-gray-700 cursor-pointer">
            Terms & Conditions
          </span>
          <span className="hover:text-gray-700 cursor-pointer">
            Legal & Privacy
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
