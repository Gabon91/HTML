/* DOM ELEMENTS */
const searchForm = document.getElementById("searchForm");
const movieTitle = document.getElementById("movieTitle");
const movieYear = document.getElementById("movieYear");
const movieType = document.getElementById("movieType");
const moviesGrid = document.getElementById("moviesGrid");
const searchInfo = document.getElementById("searchInfo");
const loading = document.getElementById("loading");
const movieModal = document.getElementById("movieModal");
const movieDetails = document.getElementById("movieDetails");
const closeModalBtn = document.getElementById("closeModalBtn");
const API_KEY = "547d7e05"; //My API key for OMDb API.
const BASE_URL = "https://www.omdbapi.com/";

/* EVENT LISTENERS */
searchForm.addEventListener("submit", searchMovies);
closeModalBtn.addEventListener("click", closeModal);
window.addEventListener("click", function(event){
    if(event.target === movieModal){
        closeModal();
    }
});


/* Main Search Function */
async function searchMovies(event){
    event.preventDefault();
    const title = movieTitle.value.trim();
    if(title === ""){
        alert("Please enter a movie title.");
        return;
    }
    showLoading(true);
    try{
        const movies = await fetchMovies();
        renderMovies(movies);
    }
    catch(error){
        moviesGrid.innerHTML = `
            <div class="empty-state">
                <h3>No Movies Found, Reason:</h3>
                <p>${error.message}</p>
            </div>
        `;
        searchInfo.textContent = "";
    }
    finally{
        showLoading(false);
    }
}

/* Fetch Movies Function */
async function fetchMovies(){
    let url = `${BASE_URL}?apikey=${API_KEY}&s=${movieTitle.value.trim()}`;
    if(movieYear.value){
        url += `&y=${movieYear.value}`;
    }
    if(movieType.value){
        url += `&type=${movieType.value}`;
    }
    const response = await fetch(url);
    const data = await response.json();
    if(data.Response === "False"){
        throw new Error(data.Error);
    }
    return data.Search;
}    


/* Fetch movie poster function */
function getPosterUrl(movie) {

    return movie.Poster === "N/A"
        ? "images/Poster_Unavailable.png"
        : movie.Poster;

}

/* Render Function */
function renderMovies(movies) {
    moviesGrid.innerHTML = "";
    searchInfo.textContent =
        `Found ${movies.length} result${movies.length === 1 ? "" : "s"}.`;
    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
            <img src="${getPosterUrl(movie)}" alt="${movie.Title}" onerror="this.onerror=null; this.src='images/Poster_Unavailable.png';">
            <div class="movie-content">
                <h3>${movie.Title}</h3>
                <p class="movie-meta">
                    📅 ${movie.Year}
                </p>
                <span class="movie-type">
                    🎬 ${capitalize(movie.Type)}
                </span>
                <button class="btn primary" onclick="showMovieDetails('${movie.imdbID}')"> More Details </button>
            </div>
        `;
        moviesGrid.appendChild(card);
    });
}

/* Render Movie Details Function */
function renderMovieDetails(movie){
    movieDetails.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : "../images/no-poster.png"}" alt="${movie.Title}">
        <div class="movie-info">
            <h2>${movie.Title}</h2>
            <div class="movie-rating">
                ⭐ IMDb ${movie.imdbRating}
            </div>
            <p><strong>Released:</strong> ${movie.Released}</p>
            <p><strong>Runtime:</strong> ${movie.Runtime}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>Director:</strong> ${movie.Director}</p>
            <p><strong>Actors:</strong> ${movie.Actors}</p>
            <p><strong>Language:</strong> ${movie.Language}</p>
            <p><strong>Awards:</strong> ${movie.Awards}</p>
            <p><strong>Plot:</strong></p>
            <p>${movie.Plot}</p>
        </div>
    `;
}

/* Close Modal Function */
function closeModal(){
    movieModal.classList.add("hidden");
}

/* Capitalize Words Function */
function capitalize(text){
    return text.charAt(0).toUpperCase() + text.slice(1);
}
/* Spinner Function */

function showLoading(show){
    if(show){
        loading.classList.remove("hidden");
    }
    else{
        loading.classList.add("hidden");
    }
}

/* More details Function */
async function showMovieDetails(imdbID){
    showLoading(true);
    try{
        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}`);
        const movie = await response.json();
        renderMovieDetails(movie);
        movieModal.classList.remove("hidden");
    }
    catch(error){
        alert("Unable to load movie details.");
    }
    finally{
        showLoading(false);
    }
}