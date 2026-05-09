import express from 'express';
import path from 'path';
import axios from 'axios';
import { fileURLToPath } from 'url';
import cors from 'cors';
import dotenv from 'dotenv'
import pokemonRoutes from './routes/pokemon.routes.js'; // Importamos las rutas

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());



app.use((req, res, next) => {
  const hora = new Date().toLocaleTimeString();
  console.log(`[${hora}] El cliente pidió un ${req.method} en la ruta ${req.url}`);
  next();
});

// --- CONEXIÓN DE RUTAS MODULARES ---
app.use('/pokemon', pokemonRoutes); //

// GET: Main list (Se queda aquí por ser visual)
app.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=150');
    const pokemons = response.data.results;
    res.render('index', { title: "Pokedex Real-Time", pokemons });
  } catch (error) {
    res.status(500).render('error', { message: "Error connecting to PokeAPI" });
  }
});

// GET: Detail (Se queda aquí por ser visual)
app.get('/view/:name', async (req, res) => {
  const { name } = req.params;
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const p = response.data;
    res.render('detail', {
      name: p.name, img: p.sprites.front_default, id: p.id,
      type: p.types[0].type.name, hp: p.stats[0].base_stat,
      attack: p.stats[1].base_stat, defense: p.stats[2].base_stat, speed: p.stats[5].base_stat,
    });
  } catch (error) {
    res.status(404).render('error', { message: "Pokémon not found" });
  }
});

// Middleware 404
app.use((req, res) => {
  res.status(404).json({ status: 404, message: "Endpoint not found" }); 0
});


app.use((err, req, res, next) => {
  console.error("🚨 ALARMA EN EL SERVIDOR:", err.message);

  res.status(err.status || 500).json({
    status: "Error",
    mensaje: "¡Oh no! El servidor está confundido y se hirió a sí mismo.",
    detalle: err.message
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));