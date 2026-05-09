# ⚡ Pokedex API - Suicide Squad Edition

API REST desarrollada con Node.js y Express para gestionar una colección de Pokémon capturados, utilizando el módulo `fs` para la persistencia de datos en un archivo JSON.

## 🛠️ Métodos y Funcionalidades

### 1. GET: `/pokemon/search`

- **Funcionalidad:** Lee el archivo `pokemones.json` y devuelve la lista de todos los Pokémon capturados. Permite filtrar por tipo usando query parameters (ej: `?type=fire`).

### 2. POST: `/pokemon/catch/:name`

- **Funcionalidad:** Consulta la PokeAPI externa para obtener los datos de un Pokémon específico, crea un objeto con su `id`, `name`, `type`, `experience`, y `weight`, y lo guarda (escribe) en el archivo JSON local.

### 3. PUT: `/pokemon/edit/:id`

- **Funcionalidad:** Recibe un ID por parámetro y nuevos datos por el body. Busca el Pokémon en el JSON local y reemplaza sus propiedades por completo, guardando los cambios en el archivo.

### 4. DELETE: `/pokemon/delete/:id`

- **Funcionalidad:** Busca un Pokémon por su ID en el archivo local. Si lo encuentra, lo elimina de la lista y vuelve a reescribir el archivo JSON actualizado.
