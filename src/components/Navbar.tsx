import { Link } from 'react-router-dom';
import { Cake as CakeIcon, Search, Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-crema/80 backdrop-blur-md border-b border-chocolate/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-chocolate rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <CakeIcon className="text-crema w-6 h-6" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">Cakes & Tartas</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <Link to="/" className="hover:text-rosa-dark transition-colors">Recetas</Link>
            <Link to="/?tipo=Vegana" className="hover:text-rosa-dark transition-colors">Veganas</Link>
            <Link to="/?sin-horno=true" className="hover:text-rosa-dark transition-colors">Sin Horno</Link>
            <button className="p-2 hover:bg-chocolate/5 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-chocolate/5 rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
