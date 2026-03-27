import { ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gray-900 text-white shadow-2xl">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=2000&q=80" 
              alt="Workspace setup" 
              className="w-full h-full object-cover opacity-30"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 px-8 py-16 md:py-24 md:px-16 flex flex-col items-start max-w-2xl">
            <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">
              Back to School Sale
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Upgrade Your Setup. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Save up to 30%.
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              Get the best deals on laptops, monitors, and accessories. Equip yourself with the tools you need to succeed.
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
              Shop the Sale <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
