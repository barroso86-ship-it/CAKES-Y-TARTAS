import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { ALL_CAKES } from "./src/data/cakes.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/cakes", (req, res) => {
    const { search, type, difficulty, vegan, glutenFree, noOven, country } = req.query;
    
    let filtered = [...ALL_CAKES];

    if (search) {
      const s = String(search).toLowerCase();
      filtered = filtered.filter(c => 
        c.nombre.toLowerCase().includes(s) || 
        c.descripcion.toLowerCase().includes(s) ||
        c.tipo.toLowerCase().includes(s)
      );
    }

    if (type) filtered = filtered.filter(c => c.tipo === type);
    if (difficulty) filtered = filtered.filter(c => c.dificultad === difficulty);
    if (vegan === 'true') filtered = filtered.filter(c => c.es_vegana);
    if (glutenFree === 'true') filtered = filtered.filter(c => c.sin_gluten);
    if (noOven === 'true') filtered = filtered.filter(c => c.sin_horno);
    if (country) filtered = filtered.filter(c => c.pais_origen === country);

    res.json(filtered);
  });

  app.get("/api/cakes/:slug", (req, res) => {
    const cake = ALL_CAKES.find(c => c.slug === req.params.slug);
    if (cake) res.json(cake);
    else res.status(404).json({ error: "Cake not found" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
