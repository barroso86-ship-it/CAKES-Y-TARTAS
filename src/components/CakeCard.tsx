import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, ChefHat, Globe, Star } from 'lucide-react';
import { Cake } from '../types';

export interface CakeCardProps {
  cake: Cake;
  index: number;
}

export default function CakeCard({ cake, index }: CakeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/tarta/${cake.slug}`} className="recipe-card block group">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src={cake.imagen} 
            alt={cake.nombre}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {cake.es_vegana && <span className="badge bg-green-100 text-green-800">🌱 Vegana</span>}
            {cake.sin_horno && <span className="badge bg-blue-100 text-blue-800">❄️ Sin Horno</span>}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white">
            <div className="flex items-center gap-1 text-rosa mb-1">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">{cake.valoracion}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold leading-tight">{cake.nombre}</h3>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-chocolate/70 line-clamp-2 text-sm">
            {cake.descripcion}
          </p>
          
          <div className="flex justify-between items-center pt-4 border-t border-chocolate/5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-chocolate/60">
              <Clock className="w-4 h-4" />
              <span>{cake.tiempo_total} min</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-chocolate/60">
              <ChefHat className="w-4 h-4" />
              <span>{cake.dificultad}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-chocolate/60">
              <Globe className="w-4 h-4" />
              <span>{cake.pais_origen}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
