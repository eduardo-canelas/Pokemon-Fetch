const pokemonCache = {};
const pokemonName = document.getElementById("pokemonName");
const searchPokemon = document.getElementById("fetchPokemon");
const pokemonImage = document.getElementById("pokemonImage");
const pokemonAudio = document.getElementById("pokemonAudio");
const ability1 = document.getElementById("move1");
const ability2 = document.getElementById("move2");
const ability3 = document.getElementById("move3");
const ability4 = document.getElementById("move4");
const addTeam = document.getElementById("addToTeam");
const teamRoster = document.getElementById("teamRoster");

async function fetchPokemon(pokemonName) {
    try {
        const notFoundMessage = document.getElementById("notFoundMessage");
        notFoundMessage.style.display = "none";


        if (pokemonCache[pokemonName]) {
            console.log("Found it Using cached data");
            const data = pokemonCache[pokemonName];
            pokemonImage.src = data.sprites.front_default;
            pokemonAudio.src = data.cries.latest;

            ability1.innerHTML = "";
            ability2.innerHTML = "";
            ability3.innerHTML = "";
            ability4.innerHTML = "";

            for (const moveItem of data.moves) {
                const moveName = moveItem.move.name;
                const option1 = document.createElement("option");
                const option2 = document.createElement("option");
                const option3 = document.createElement("option");
                const option4 = document.createElement("option");

                option1.textContent = moveName;
                option2.textContent = moveName;
                option3.textContent = moveName;
                option4.textContent = moveName;

                ability1.appendChild(option1);
                ability2.appendChild(option2);
                ability3.appendChild(option3);
                ability4.appendChild(option4);
            }
            return;
        }

        console.log("Fetching from API");

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok) {
            throw new Error("Pokemon not found");
        }

        const data = await response.json();
        console.log(data);

        pokemonCache[pokemonName] = data;

        pokemonImage.src = data.sprites.front_default;
        pokemonAudio.src = data.cries.latest;

        ability1.innerHTML = "";
        ability2.innerHTML = "";
        ability3.innerHTML = "";
        ability4.innerHTML = "";

        for (const moveItem of data.moves) {
            const moveName = moveItem.move.name;
            const option1 = document.createElement("option");
            const option2 = document.createElement("option");
            const option3 = document.createElement("option");
            const option4 = document.createElement("option");

            option1.textContent = moveName;
            option2.textContent = moveName;
            option3.textContent = moveName;
            option4.textContent = moveName;

            ability1.appendChild(option1);
            ability2.appendChild(option2);
            ability3.appendChild(option3);
            ability4.appendChild(option4);
        }

    } catch (error) {
        console.log(error);
        const notFoundMessage = document.getElementById("notFoundMessage");
        notFoundMessage.style.display = "flex";
        notFoundMessage.innerText = "No Pokemon Found with that name or ID";
    }
}


addTeam.addEventListener("click", () => {
    teamRoster.style.display = "flex";
    const selectedMove1 = ability1.value;
    const selectedMove2 = ability2.value;
    const selectedMove3 = ability3.value;
    const selectedMove4 = ability4.value;
    const memberCard = document.createElement("div");
    const memberImage = document.createElement("img");
    const moveList = document.createElement("ul");

    memberCard.classList.add("team-member");
    memberImage.src = pokemonImage.src;
    const li1 = document.createElement("li");
    const li2 = document.createElement("li");
    const li3 = document.createElement("li");
    const li4 = document.createElement("li");

    li1.textContent = selectedMove1;
    li2.textContent = selectedMove2;
    li3.textContent = selectedMove3;
    li4.textContent = selectedMove4;

    moveList.appendChild(li1);
    moveList.appendChild(li2);
    moveList.appendChild(li3);
    moveList.appendChild(li4);

    memberCard.appendChild(memberImage);
    memberCard.appendChild(moveList);
    teamRoster.appendChild(memberCard);

})

searchPokemon.addEventListener("click", () => {
    let pokeName = pokemonName.value.toLowerCase();
    fetchPokemon(pokeName);
})




