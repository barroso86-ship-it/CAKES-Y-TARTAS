import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, ChefHat, Globe, Flame, Users, CheckCircle2 } from 'lucide-react';
import { Cake } from '../types';

export default function CakeDetail() {
  const { slug } = useParams();
  const [cake, setCake] = useState<Cake | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCake = async () => {
      try {
        const res = await fetch(`/api/cakes/${slug}`);
        const data = await res.json();
        setCake(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCake();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) return (
    <div className="flex justify-center py-40">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-chocolate"></div>
    </div>
  );

  if (!cake) return (
    <div className="max-w-7xl mx-auto px-4 py-40 text-center">
      <h2 className="text-3xl font-serif mb-4">Tarta no encontrada</h2>
      <Link to="/" className="text-chocolate underline">Volver al inicio</Link>
    </div>
  );

  // Schema.org Recipe Data
  const recipeSchema = {
    "@context": "https://schema.org/",
    "@type": "Recipe",
    "name": cake.nombre,
    "image": cake.imagen,
    "description": cake.descripcion,
    "recipeCategory": "Cake",
    "recipeCuisine": cake.pais_origen,
    "prepTime": `PT${cake.tiempo_preparacion}M`,
    "cookTime": `PT${cake.tiempo_horneado}M`,
    "totalTime": `PT${cake.tiempo_total}M`,
    "recipeYield": `${cake.porciones} servings`,
    "recipeIngredient": cake.ingredientes.map(i => `${i.amount} ${i.item}`),
    "recipeInstructions": cake.pasos.map(p => ({ "@type": "HowToStep", "text": p })),
    "nutrition": {
      "@type": "NutritionInformation",
      "calories": `${cake.calorias_aprox} calories`
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>{`${cake.nombre} | Receta Profesional`}</title>
        <meta name="description" content={cake.descripcion} />
        <script type="application/ld+json">
          {JSON.stringify(recipeSchema)}
        </script>
      </Helmet>

      <Link to="/" className="inline-flex items-center gap-2 text-chocolate/60 hover:text-chocolate mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Volver a recetas
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-[600px]"
        >
          <img 
            src={cake.imagen} 
            alt={cake.nombre}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 right-6 flex flex-col gap-3">
            {cake.es_vegana && <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">🌱 VEGANA</span>}
            {cake.sin_gluten && <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">🌾 SIN GLUTEN</span>}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 text-rosa-dark font-bold mb-4">
            <Globe className="w-5 h-5" />
            <span className="uppercase tracking-widest text-sm">{cake.pais_origen}</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">{cake.nombre}</h1>
          <p className="text-xl text-chocolate/70 mb-10 leading-relaxed">
            {cake.descripcion}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-8 bg-white rounded-3xl border border-chocolate/5 shadow-sm">
            <div className="text-center">
              <Clock className="w-6 h-6 mx-auto mb-2 text-rosa-dark" />
              <span className="block text-xs font-bold text-chocolate/40 uppercase">Total</span>
              <span className="font-bold">{cake.tiempo_total} min</span>
            </div>
            <div className="text-center">
              <ChefHat className="w-6 h-6 mx-auto mb-2 text-rosa-dark" />
              <span className="block text-xs font-bold text-chocolate/40 uppercase">Dificultad</span>
              <span className="font-bold">{cake.dificultad}</span>
            </div>
            <div className="text-center">
              <Users className="w-6 h-6 mx-auto mb-2 text-rosa-dark" />
              <span className="block text-xs font-bold text-chocolate/40 uppercase">Porciones</span>
              <span className="font-bold">{cake.porciones}</span>
            </div>
            <div className="text-center">
              <Flame className="w-6 h-6 mx-auto mb-2 text-rosa-dark" />
              <span className="block text-xs font-bold text-chocolate/40 uppercase">Calorías</span>
              <span className="font-bold">{cake.calorias_aprox} kcal</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-1">
          <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
            Ingredientes
            <span className="h-px flex-grow bg-chocolate/10"></span>
          </h2>
          <ul className="space-y-4">
            {cake.ingredientes.map((ing, i) => (
              <li key={i} className="flex justify-between items-center p-4 bg-white rounded-xl border border-chocolate/5 hover:border-rosa transition-colors">
                <span className="font-medium">{ing.item}</span>
                <span className="text-rosa-dark font-bold">{ing.amount}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
            Preparación
            <span className="h-px flex-grow bg-chocolate/10"></span>
          </h2>
          <div className="space-y-8">
            {cake.pasos.map((paso, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex-shrink-0 w-12 h-12 bg-rosa/20 text-rosa-dark rounded-full flex items-center justify-center font-bold text-xl group-hover:bg-rosa group-hover:text-crema transition-colors">
                  {i + 1}
                </div>
                <div className="pt-2">
                  <p className="text-lg text-chocolate/80 leading-relaxed">
                    {paso}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-chocolate text-crema rounded-3xl">
            <div className="flex items-center gap-4 mb-4">
              <CheckCircle2 className="text-rosa w-8 h-8" />
              <h3 className="text-2xl font-serif font-bold">Consejo del Chef</h3>
            </div>
            <p className="text-crema/80 italic">
              "Para obtener el mejor resultado, asegúrate de que todos los ingredientes estén a temperatura ambiente antes de comenzar. ¡La paciencia es el ingrediente secreto!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
