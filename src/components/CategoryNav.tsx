import { categories } from '../data';
import * as Icons from 'lucide-react';

export default function CategoryNav() {
  return (
    <section className="py-12 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">Shop by Category</h2>
        
        <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 space-x-6 scrollbar-hide">
          {categories.map((category) => {
            // @ts-ignore
            const IconComponent = Icons[category.icon] || Icons.HelpCircle;
            
            return (
              <a 
                key={category.id} 
                href="#" 
                className="flex flex-col items-center min-w-[100px] group"
              >
                <div className="w-20 h-20 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center mb-3 group-hover:shadow-md group-hover:border-blue-200 group-hover:bg-blue-50 transition-all duration-300">
                  <IconComponent className="w-8 h-8 text-gray-600 group-hover:text-blue-600 transition-colors" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors text-center">
                  {category.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
