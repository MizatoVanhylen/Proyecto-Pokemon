import express from 'express';
import path from 'path';
import axios from 'axios';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Configuración para usar __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. CORRECCIÓN DE RUTA CRÍTICA: 
const POKE_FILE = path.join(__dirname, '..', 'data', 'pokemones.json');

const readLocalPokes = () => {
  const data = fs.readFileSync(POKE_FILE, 'utf-8');
  return JSON.parse(data);
};

const writeLocalPokes = (data) => {
  fs.writeFileSync(POKE_FILE, JSON.stringify(data, null, 2));
};

// GET: Status del servidor
export const getInfo = (req, res) => {
  res.json({
    app: "PokeAPI Mizy edition",
    version: "1.0.0",
    status: "Online",
    server_time: new Date()
  });
};

// POST: "Capturar" Pokémon
export const catchPokemon = async (req, res, next) => {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${req.params.name}`);
    const p = response.data;

    const newPokemon = {
      id: p.id,
      name: p.name,
      type: p.types[0].type.name,
      experience: p.base_experience,
      weight: p.weight
    };

    const pokeList = readLocalPokes();
    pokeList.push(newPokemon);
    writeLocalPokes(pokeList);

    res.status(201).json({ message: "Caught successfully", pokemon: newPokemon });
  } catch (error) {
    next(error);
  }
};

// PUT: Editar un Pokémon capturado 
export const editPokemon = (req, res) => {
  const { id } = req.params;
  let pokeList = readLocalPokes();
  const index = pokeList.findIndex(p => p.id.toString() === id);

  if (index !== -1) {
    pokeList[index] = { ...pokeList[index], ...req.body };
    writeLocalPokes(pokeList);
    res.json({ message: "Updated successfully", pokemon: pokeList[index] });
  } else {
    res.status(404).json({ error: "Pokémon not found in your collection" });
  }
};

// DELETE: Eliminar de la colección
export const deletePokemon = (req, res) => {
  const { id } = req.params;
  let pokeList = readLocalPokes();
  const newList = pokeList.filter(p => p.id.toString() !== id);

  if (pokeList.length !== newList.length) {
    writeLocalPokes(newList);
    res.send(`Pokémon ID ${id} deleted.`);
  } else {
    res.status(404).json({ error: "Pokémon not found." });
  }
};

// GET: Buscar usando Query Parameters 
export const searchPokemon = (req, res) => {
  const { type } = req.query;
  const pokeList = readLocalPokes();

  if (type) {
    const filtered = pokeList.filter(p => p.type.toLowerCase() === type.toLowerCase());
    if (filtered.length === 0) {
      return res.status(404).json({ message: `You don't have any ${type} type Pokémon` });
    }
    return res.json(filtered);
  }
  res.json(pokeList);
};

// PATCH: Actualización del registro 
export const modifyPokemon = (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  let pokeList = readLocalPokes();
  const index = pokeList.findIndex(p => p.id.toString() === id);

  if (index !== -1) {
    pokeList[index] = { ...pokeList[index], ...updateData };
    writeLocalPokes(pokeList);
    res.json({ message: "Partial update successful", pokemon: pokeList[index] });
  } else {
    res.status(404).json({ error: "The Pokémon doesn't exist in your collection" });
  }
};