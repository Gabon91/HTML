// =============================
// DOM ELEMENTS
// =============================

const board = document.getElementById("gameBoard");
const timerLabel = document.getElementById("timer");
const movesLabel = document.getElementById("moves");
const pairsLabel = document.getElementById("pairs");
const playAgainBtn = document.getElementById("playAgainBtn");
const loading = document.getElementById("loading");
const difficultySelect = document.getElementById("difficulty");
const newGameBtn = document.getElementById("newGameBtn");
const bestScoreLabel = document.getElementById("bestScore");
const BEST_SCORE_KEY ="pokemon-memory-best-score";

// =============================
// GAME STATE
// =============================

const gameState = {

    cards: [],

    firstCard: null,

    secondCard: null,

    boardLocked: false,

    moves: 0,

    matchedPairs: 0,

    totalPairs: 6,

    timer: 0,

    timerInterval: null

};

// =============================
// API
// =============================

const MAX_POKEMON_ID = 151;
const CARD_BACK_IMAGE = "images/card_back.png";
const DEFAULT_IMAGE = "assets/default.png";

// =============================
// INITIALIZATION
// =============================

document.addEventListener("DOMContentLoaded", () => {
    initGame();
});
newGameBtn.addEventListener("click", initGame);
difficultySelect.addEventListener("change", initGame);
playAgainBtn.addEventListener("click", () => {

    document
        .getElementById("victoryModal")
        .classList
        .add("hidden");

    initGame();

});


// =============================
// MAIN GAME
// =============================

async function initGame() {

    resetGame();

    showLoading(true);

    gameState.totalPairs = Number(difficultySelect.value);

    try {

        const cards = await loadPokemonCards(gameState.totalPairs);

        gameState.cards = shuffle(cards);

        renderBoard();
        startTimer();
        loadBestScore();

    } catch (error) {
        console.error(error);
        alert("Failed loading Pokémon.");
    } finally {
        showLoading(false);
    }
}

// =============================
// RESET
// =============================

function resetGame() {

    clearInterval(gameState.timerInterval);

    gameState.cards = [];

    gameState.firstCard = null;

    gameState.secondCard = null;

    gameState.boardLocked = false;

    gameState.moves = 0;

    gameState.matchedPairs = 0;

    gameState.timer = 0;

    timerLabel.textContent = "00:00";

    movesLabel.textContent = "0";

    pairsLabel.textContent = `0 / ${difficultySelect.value}`;

    board.innerHTML = "";

}

// =============================
// LOADING
// =============================

function showLoading(show) {

    loading.classList.toggle("hidden", !show);

}

// =============================
// RANDOM IDS
// =============================

function getUniqueRandomIds(count) {

    const ids = new Set();

    while (ids.size < count) {

        const id = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;

        ids.add(id);

    }

    return [...ids];

}

// =============================
// FETCH SINGLE POKEMON
// =============================

async function fetchPokemonById(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    if (!response.ok) {
        throw new Error("Failed loading Pokémon");
    }
    const pokemon = await response.json();

    return {
        pokemonId: pokemon.id,
        name:
            pokemon.name.charAt(0).toUpperCase() +
            pokemon.name.slice(1),
        image:
            pokemon.sprites.other["official-artwork"].front_default
            ||
            DEFAULT_IMAGE

    };

}

// =============================
// LOAD ALL POKEMON
// =============================

async function loadPokemonCards(pairCount) {
    const ids = getUniqueRandomIds(pairCount);
    const promises = ids.map(id => fetchPokemonById(id));
    const pokemonList = await Promise.all(promises);
    const cards = [];

    pokemonList.forEach(pokemon => {
        cards.push({
            ...pokemon,
            matched: false,
            uniqueId: crypto.randomUUID()
        });

        cards.push({
            ...pokemon,
            matched: false,
            uniqueId: crypto.randomUUID()
        });
    });
    return cards;
}

// =============================
// SHUFFLE
// =============================

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// =============================
// CREATE BOARD
// =============================

function renderBoard() {

    board.innerHTML = "";
    board.style.setProperty("--columns", gameState.totalPairs <= 6 ? 4 : gameState.totalPairs <= 8 ? 4 : 5);
    gameState.cards.forEach(card => {

        const cardElement = document.createElement("div");

        cardElement.className = "memory-card";

        cardElement.dataset.id = card.uniqueId;

        cardElement.innerHTML = `

            <div class="card-inner">

                <div class="card-front">

                    <img
                        src="${CARD_BACK_IMAGE}"
                        alt="Card Back">

                </div>

                <div class="card-back">

                    <img
                        src="${card.image}"
                        alt="${card.name}"
                        onerror="this.src='${DEFAULT_IMAGE}'">
                    <span>${card.name}</span>
                </div>
            </div>
        `;
        cardElement.addEventListener(
            "click",
            () => flipCard(cardElement, card)
        );

        board.appendChild(cardElement);

    });

}

function flipCard(cardElement, card) {


    if (gameState.boardLocked) {
        return;
    }


    if (cardElement.classList.contains("flipped")) {
        return;
    }


    if (card.matched) {
        return;
    }


    cardElement.classList.add("flipped");


    if (!gameState.firstCard) {

        gameState.firstCard = {
            element: cardElement,
            data: card
        };

        return;
    }


    gameState.secondCard = {
        element: cardElement,
        data: card
    };


    checkMatch();

}

function checkMatch() {
    const first = gameState.firstCard.data;
    const second = gameState.secondCard.data;
    gameState.moves++;
    updateMoves();

    if(first.pokemonId === second.pokemonId) {
        handleMatch();
    }
    else {
        handleMismatch();
    }
}

function handleMatch() {
    gameState.firstCard.data.matched = true;
    gameState.secondCard.data.matched = true;

    gameState.firstCard.element.classList.add("matched");
    gameState.secondCard.element.classList.add("matched");

    gameState.matchedPairs++;
    updatePairs();
    resetTurn();
    checkWin();
}

function handleMismatch() {
    gameState.boardLocked = true;
    setTimeout(() => {
        gameState.firstCard
            .element
            .classList
            .remove("flipped");
        gameState.secondCard
            .element
            .classList
            .remove("flipped");
        resetTurn();
    }, 1000);
}

function resetTurn() {
    gameState.firstCard = null;
    gameState.secondCard = null;
    gameState.boardLocked = false;
}

function updateMoves() {
    movesLabel.textContent =
        gameState.moves;
}

function updatePairs() {
    pairsLabel.textContent =`${gameState.matchedPairs} / ${gameState.totalPairs}`;
}

function checkWin() {
        console.log(
        gameState.matchedPairs,
        gameState.totalPairs);
    if(gameState.matchedPairs === gameState.totalPairs)
    {
                console.log("YOU WIN!");

        clearInterval(gameState.timerInterval);
        saveBestScore();
        showVictoryModal();    
    }
}

function showVictoryModal() {

    const modal = document.getElementById("victoryModal");
    document.getElementById("finalMoves").textContent =`Moves: ${gameState.moves}`;
    document.getElementById("finalTime").textContent =`Time: ${timerLabel.textContent}`;
    modal.classList.remove("hidden");

}

function startTimer() {

    clearInterval(gameState.timerInterval);

    gameState.timer = 0;

    timerLabel.textContent = "00:00";

    gameState.timerInterval = setInterval(() => {

        gameState.timer++;

        const minutes = String(
            Math.floor(gameState.timer / 60)
        ).padStart(2, "0");

        const seconds = String(
            gameState.timer % 60
        ).padStart(2, "0");

        timerLabel.textContent =
            `${minutes}:${seconds}`;

    }, 1000);
}

function saveBestScore() {

    const best = JSON.parse(localStorage.getItem(BEST_SCORE_KEY));
    const current = {
        moves: gameState.moves,
        time: gameState.timer
    };

    if(!best){
        localStorage.setItem(
            BEST_SCORE_KEY,
            JSON.stringify(current)
        );
        return;
    }

    if(current.moves < best.moves){
        localStorage.setItem(
            BEST_SCORE_KEY,
            JSON.stringify(current)
        );
    }
}

function loadBestScore(){
    const best = JSON.parse(localStorage.getItem(BEST_SCORE_KEY));
    if(!best){
        bestScoreLabel.textContent = "-";
        return;
    }
    bestScoreLabel.textContent = `${best.moves} moves`;
}