// routes/pokemon.routes.js
import express from 'express';
import {
  getInfo,
  catchPokemon,
  editPokemon,
  deletePokemon,
  searchPokemon,
  modifyPokemon
} from '../controllers/pokemon.controller.js';

const router = express.Router();


router.get('/info', getInfo);
router.post('/catch/:name', catchPokemon);
router.put('/edit/:id', editPokemon);
router.delete('/delete/:id', deletePokemon);
router.get('/search', searchPokemon);
router.patch('/modify/:id', modifyPokemon);

export default router;