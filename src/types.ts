export interface Ingredient {
  item: string;
  amount: string;
}

export interface Cake {
  id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  pais_origen: string;
  tiempo_preparacion: number; // min
  tiempo_horneado: number; // min
  tiempo_total: number; // min
  dificultad: 'Fácil' | 'Media' | 'Difícil';
  calorias_aprox: number;
  porciones: number;
  tipo: string;
  es_vegana: boolean;
  sin_gluten: boolean;
  sin_horno: boolean;
  ingredientes: Ingredient[];
  pasos: string[];
  imagen: string;
  fecha_creacion: string;
  popularidad: number; // 1-100
  valoracion: number; // 1-5
}
