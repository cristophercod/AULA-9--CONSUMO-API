const typeColors = {
    grass: "#78C850",
    fire: "#F08030",
    water: "#6890F0",
    electric: "#F8D030",
    bug: "#A8B820",
    normal: "#A8A878",
    poison: "#A040A0",
    ground: "#E0C068",
    fairy: "#EE99AC",
    fighting: "#C03028",
    psychic: "#F85888",
    rock: "#B8A038",
    ghost: "#705898",
    ice: "#98D8D8",
    dragon: "#7038F8"
};

function returnResponse(response) {
    return response.json();
}

function itemFor(item) {
    const listPokemon = document.getElementById("poke-list");

    const parts = item.url.split("/").filter(Boolean);
    const id = parts[parts.length - 1];

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(res => res.json())
        .then(data => {

            const imagePokemon = document.createElement("img");
            imagePokemon.src = data.sprites.other.home.front_default;
            imagePokemon.width = 200;

            const namePokemon = document.createElement("h3");
            namePokemon.innerText = `#${data.id} - ${data.name}`;

            const typePokemon = document.createElement("p");
            typePokemon.innerText = "Tipo: " + data.types.map(t => t.type.name).join(", ");

            const line = document.createElement("li");

            line.appendChild(imagePokemon);
            line.appendChild(namePokemon);
            line.appendChild(typePokemon);

            
            line.addEventListener("click", () => {
                openModal(data);
            });

            line.style.order = data.id;
            listPokemon.appendChild(line);
        });
}

function jsonResponse(json) {
    json.results.forEach(itemFor);
}

function loadPokemonList() {
    fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151")
        .then(returnResponse)
        .then(jsonResponse)
        .catch(error => console.log(error));
}

const closeBtn = document.getElementById("close");

closeBtn.onclick = function() {
    document.getElementById("modal").style.display = "none";
}

loadPokemonList();

function openModal(data) {
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modal-body");
    const modalContent = document.querySelector(".modal-content");

    modal.style.display = "block";

    
    const mainType = data.types[0].type.name;

    
    const color = typeColors[mainType] || "#777";

    
    modalContent.style.background = color;

    modalBody.innerHTML = `
        <h2>#${data.id} - ${data.name}</h2>
        <img src="${data.sprites.other.home.front_default}" width="200"/>
        <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
        <p><strong>Altura:</strong> ${data.height}</p>
        <p><strong>Peso:</strong> ${data.weight}</p>
        <p><strong>HP:</strong> ${data.stats[0].base_stat}</p>
    `;
}