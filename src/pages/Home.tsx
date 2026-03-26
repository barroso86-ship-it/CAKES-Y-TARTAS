import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Clock, ChefHat, Globe, Flame } from 'lucide-react';
import { Cake } from '../types';
import CakeCard from '../components/CakeCard';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    difficulty: searchParams.get('difficulty') || '',
    vegan: searchParams.get('vegan') === 'true',
    glutenFree: searchParams.get('glutenFree') === 'true',
    noOven: searchParams.get('noOven') === 'true',
  });

  useEffect(() => {
    const fetchCakes = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams(searchParams).toString();
        const res = await fetch(`/api/cakes?${query}`);
        const data = await res.json();
        setCakes(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCakes();
  }, [searchParams]);

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, String(v));
    });
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>Cakes & Tartas | Las mejores recetas de repostería profesional</title>
        <meta name="description" content="Descubre más de 50 recetas de tartas profesionales: tradicionales, veganas, sin gluten y sin horno. Filtra por dificultad, tiempo y calorías." />
      </Helmet>

      <header className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl font-bold mb-6"
        >
          El Arte de la <span className="text-rosa-dark italic">Repostería</span>
        </motion.h1>
        <p className="text-xl text-chocolate/70 max-w-2xl mx-auto">
          Explora nuestra colección curada de tartas artesanales. Desde clásicos españoles hasta innovaciones veganas.
        </p>
      </header>

      <div className="mb-12 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/40 w-5 h-5" />
            <input 
              type="text"
              placeholder="Busca por nombre, ingrediente o tipo..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-chocolate/10 rounded-2xl focus:ring-2 focus:ring-rosa/50 focus:border-rosa outline-none transition-all"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-chocolate text-crema rounded-2xl hover:bg-chocolate-light transition-colors"
          >
            <Filter className="w-5 h-5" />
            Filtros
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-2xl border border-chocolate/5 shadow-sm">
                <div>
                  <label className="block text-sm font-semibold mb-2">Dificultad</label>
                  <select 
                    className="w-full p-2 bg-crema rounded-lg border-none outline-none"
                    value={filters.difficulty}
                    onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                  >
                    <option value="">Todas</option>
                    <option value="Fácil">Fácil</option>
                    <option value="Media">Media</option>
                    <option value="Difícil">Difícil</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id="vegan"
                    checked={filters.vegan}
                    onChange={(e) => handleFilterChange('vegan', e.target.checked)}
                    className="w-5 h-5 accent-chocolate"
                  />
                  <label htmlFor="vegan" className="text-sm font-semibold">Vegana 🌱</label>
                </div>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id="glutenFree"
                    checked={filters.glutenFree}
                    onChange={(e) => handleFilterChange('glutenFree', e.target.checked)}
                    className="w-5 h-5 accent-chocolate"
                  />
                  <label htmlFor="glutenFree" className="text-sm font-semibold">Sin Gluten 🌾</label>
                </div>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id="noOven"
                    checked={filters.noOven}
                    onChange={(e) => handleFilterChange('noOven', e.target.checked)}
                    className="w-5 h-5 accent-chocolate"
                  />
                  <label htmlFor="noOven" className="text-sm font-semibold">Sin Horno ❄️</label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-chocolate"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cakes.map((cake, index) => (
            // @ts-ignore
            <CakeCard key={cake.id} cake={cake} index={index} />
          ))}
        </div>
      )}

      {!loading && cakes.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-chocolate/50">No hemos encontrado tartas que coincidan con tus filtros.</p>
          <button 
            onClick={() => {
              setFilters({ search: '', difficulty: '', vegan: false, glutenFree: false, noOven: false });
              setSearchParams({});
            }}
            className="mt-4 text-chocolate font-bold underline"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
