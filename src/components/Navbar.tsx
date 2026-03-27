import { ShoppingCart, Search, Menu, User, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="text-2xl font-bold tracking-tighter text-black">
              DAVE<span className="font-light text-gray-500">ELECTRONICS</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">Store</a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">Mac</a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">iPad</a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">iPhone</a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">Watch</a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">Accessories</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-black transition-colors rounded-full hover:bg-gray-100">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-black transition-colors rounded-full hover:bg-gray-100">
              <User className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-black transition-colors rounded-full hover:bg-gray-100 relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-gray-600 hover:text-black transition-colors rounded-full hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg absolute w-full">
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Store</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Mac</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">iPad</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">iPhone</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Watch</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Accessories</a>
        </div>
      )}
    </nav>
  );
}
