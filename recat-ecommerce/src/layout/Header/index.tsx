import React from "react";
import { Search, ShoppingBag } from "lucide-react";

const Navbar: React.FC = () => {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center mr-4">
          <a href="/" className="block w-28 h-10 md:w-32 md:h-12"> 
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 135.466 38.189" aria-hidden>
              <title>Archi</title>
              <path d="M31.6,25.834V63.59H26.776V41.014H17.523L1.436,63.59H0L26.776,25.834ZM26.761,28.2l-8.376,11.54h8.376Zm19.768-2.365q9.528.647,9.528,7.57T46.529,41.02L62.45,63.59H61.017L45.428,41.977V63.59h-4.8V25.834Zm-.962,1.1V39.772q5.241,0,5.241-6.42T45.567,26.933Zm39.077-1.122a23.226,23.226,0,0,1,11.672,3.082v1.789a16.29,16.29,0,0,0-10.794-4.135c-9.435,0-17.083,8.232-17.083,18.386S76.087,63.32,85.522,63.32a16.29,16.29,0,0,0,10.794-4.135v1.732A23.226,23.226,0,0,1,84.644,64c-11.829,0-21.418-8.549-21.418-19.095S72.815,25.811,84.644,25.811Zm17.961,0h5.1V39.74h9.172V25.811h4.858V63.32h-4.858V40.961H107.7V63.32h-5.1Zm27.962,0h4.9V63.32h-4.9Z" transform="translate(0 -25.811)" fillRule="evenodd"></path>
            </svg>
          </a>
        </div>

        {/* Search - centered on larger screens, hidden on very small */}
        <div className="flex-1 mx-4 md:mx-10 hidden sm:flex items-center justify-center">
          <div className="relative w-full max-w-xl">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search anything..."
              className="w-full bg-gray-50 border border-transparent rounded-full pl-10 pr-4 py-2 md:py-3 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-300 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button aria-label="Cart" className="relative">
            <ShoppingBag
              size={24}
              className="text-gray-800 cursor-pointer hover:text-lime-600 transition"
            />
            <span className="absolute -top-1 -right-1 bg-lime-400 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
