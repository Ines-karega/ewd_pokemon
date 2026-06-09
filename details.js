// Run when the page loads
document.addEventListener('DOMContentLoaded', function () {
  loadDetails();
});

async function loadDetails() {
  // Step 1: Read the ?name= query parameter from the URL
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name'); // e.g. "bulbasaur"

  // Step 2: Fetch that Pokémon's full data from the API
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const pokemon = await response.json();

  // Step 3: Pull out the info we want to display
  const image = pokemon.sprites.front_default;
  const height = pokemon.height;         // in decimetres
  const weight = pokemon.weight;         // in hectograms
  const types = pokemon.types;           // array of type objects
  const hp = pokemon.stats[0].base_stat; // first stat is always HP

  // Step 4: Build the types badges HTML
  let typesHTML = '';
  for (let i = 0; i < types.length; i++) {
    typesHTML += `<span class="type-badge">${types[i].type.name}</span>`;
  }

  // Step 5: Inject everything into the detail card
  const card = document.getElementById('detail-card');
  card.innerHTML = `
    <img src="${image}" alt="${name}" />
    <h2>${name}</h2>
    <p>❤️ HP: ${hp}</p>
    <p>📏 Height: ${height / 10} m</p>
    <p>⚖️ Weight: ${weight / 10} kg</p>
    <div class="types">${typesHTML}</div>
  `;
}
