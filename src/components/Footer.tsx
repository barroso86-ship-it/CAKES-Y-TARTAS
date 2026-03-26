import { Cake, Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-chocolate text-crema pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-crema rounded-xl flex items-center justify-center">
                <Cake className="text-chocolate w-6 h-6" />
              </div>
              <span className="font-serif text-3xl font-bold tracking-tight">Cakes & Tartas</span>
            </Link>
            <p className="text-crema/60 max-w-md text-lg mb-8">
              Tu destino definitivo para la repostería de alta gama. Recetas probadas, consejos profesionales y una comunidad apasionada por el dulce.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-crema/10 hover:bg-crema/20 rounded-full transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-crema/10 hover:bg-crema/20 rounded-full transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-crema/10 hover:bg-crema/20 rounded-full transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Explorar</h4>
            <ul className="space-y-4 text-crema/60">
              <li><Link to="/" className="hover:text-crema transition-colors">Todas las Recetas</Link></li>
              <li><Link to="/?difficulty=Fácil" className="hover:text-crema transition-colors">Recetas Fáciles</Link></li>
              <li><Link to="/?vegan=true" className="hover:text-crema transition-colors">Repostería Vegana</Link></li>
              <li><Link to="/?noOven=true" className="hover:text-crema transition-colors">Sin Horno</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Newsletter</h4>
            <p className="text-crema/60 mb-4">Recibe una receta nueva cada semana en tu email.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-crema/10 border-none rounded-lg px-4 py-2 flex-grow outline-none focus:ring-1 focus:ring-crema/50"
              />
              <button className="bg-rosa text-chocolate px-4 py-2 rounded-lg font-bold hover:bg-rosa-dark transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-crema/10 text-center text-crema/40 text-sm">
          <p>© 2026 Cakes & Tartas Pro. Todos los derechos reservados. Diseñado para amantes del dulce.</p>
        </div>
      </div>
    </footer>
  );
}
