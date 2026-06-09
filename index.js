// Wait for the page to fully load before running our code
document.addEventListener('DOMContentLoaded', function () {
  loadPokemon();
});

// --- Main function: fetch and display 50 Pokémon ---
async function loadPokemon() {
  // Step 1: Fetch a list of 50 Pokémon from the API
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
  const data = await response.json();
  const pokemonList = data.results; // Array of { name, url }

  // Step 2: Get the grid container from the HTML
  const grid = document.getElementById('pokemon-grid');

  // Step 3: Loop through each Pokémon and create a card
  for (let i = 0; i < pokemonList.length; i++) {
    const pokemon = pokemonList[i];

    // Each Pokémon has an ID (1, 2, 3...) — we extract it from its URL
    const id = i + 1;

    // The official sprite image URL
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    // Build the card HTML
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${imageUrl}" alt="${pokemon.name}" />
      <h3>#${id} ${pokemon.name}</h3>
      <button onclick="goToDetails('${pokemon.name}')">View Details</button>
    `;

    // Add the card to the grid
    grid.appendChild(card);
  }
}

// --- Navigate to the details page with the Pokémon name as a query param ---
function goToDetails(name) {
  // e.g. details.html?name=bulbasaur
  window.location.href = `details.html?name=${name}`;
}
