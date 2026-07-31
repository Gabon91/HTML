# Portfolio Website - Gabi Levi

This is a professional personal landing website built with HTML, CSS, and JavaScript. It presents Gabi Levi as a Full Stack Developer, highlights core technical skills, and showcases three interactive JavaScript-based projects.

## Overview

The website includes:
- A polished landing page with a personal introduction
- A skills section highlighting technologies and expertise
- A portfolio section featuring three JavaScript projects
- Contact information and a contact form for potential opportunities

## How to Run

1. Open the project folder in your browser.
2. Launch index.html to view the main portfolio landing page.
3. Open each sub-project folder and run its own index.html file.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- APIs


## Featured Projects

1. Memory Cards Game
   - Folder: memoryCardsGame
   - A playful memory matching game built with JavaScript
   - The card design uses a Pokémon-inspired theme and integrates the PokeAPI - https://pokeapi.co/

2. Screen Builder Application
   - Folder: ScreenBuilderApplication
   - A UI-based application for creating and arranging screen layouts

3. Movie Search
   - Folder: MovieSearch
   - A movie discovery app built with JavaScript and the OMDb API https://www.omdbapi.com/
   - My API Key = "547d7e05"


## Project Functions

### Memory Cards Game
- initGame() — initializes the game, resets state, loads cards, and starts the timer.
- resetGame() — clears the board, timer, moves, and game-state values.
- showLoading(show) — shows or hides the loading indicator.
- getUniqueRandomIds(count) — generates a set of unique Pokémon IDs for the game.
- fetchPokemonById(id) — retrieves a single Pokémon from the PokeAPI.
- loadPokemonCards(pairCount) — creates matching card pairs for the selected difficulty.
- shuffle(array) — randomizes the order of cards.
- renderBoard() — creates and displays the card elements on the board.
- flipCard(cardElement, card) — flips a selected card and checks for a match.
- checkMatch() — compares the first and second flipped cards.
- handleMatch() — marks matched cards and updates the score.
- handleMismatch() — flips cards back over when they do not match.
- resetTurn() — clears the current turn state after a comparison.
- updateMoves() — updates the displayed move count.
- updatePairs() — updates the displayed matched-pair progress.
- checkWin() — checks whether all pairs are matched and ends the game.
- showVictoryModal() — displays the victory modal with game results.
- startTimer() — starts the timer for the game session.
- saveBestScore() — stores the best score in local storage.
- loadBestScore() — loads the best score from local storage.
- updateBestScore() — updates the displayed best score.

### Screen Builder Application
- toggleImageInput() — shows or hides the image URL field based on the selected element type.
- addElement(event) — adds a new element or updates an existing one from the form.
- validateForm() — checks whether the form inputs are valid before saving.
- render() — displays all current elements in the preview area.
- createHTMLElement(element) — creates the correct HTML element based on the chosen type.
- updateCounter() — updates the number of elements shown in the UI.
- clearScreen() — removes all elements from the builder.
- deleteElement(id) — removes one element from the preview list.
- editElement(id) — loads an existing element into the form for editing.
- saveToStorage() — stores the elements in local storage.
- loadFromStorage() — loads saved elements from local storage on page load.

### Movie Search
- searchMovies(event) — handles the search form submission and triggers the movie lookup.
- fetchMovies() — requests movies from the OMDb API using the current search criteria.
- getPosterUrl(movie) — returns a valid poster image or fallback image.
- renderMovies(movies) — displays the movie results in the grid.
- renderMovieDetails(movie) — shows detailed information about a selected movie in the modal.
- closeModal() — closes the movie details modal.
- capitalize(text) — capitalizes the first letter of a text string.
- showLoading(show) — toggles the loading spinner visibility.
- showMovieDetails(imdbID) — fetches and displays details for a specific movie.

## Author

Gabi Levi

## Purpose

This project serves as a personal portfolio and demonstration of web development skills, creativity, and JavaScript-based application development.