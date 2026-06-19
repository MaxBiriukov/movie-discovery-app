let allMovies = [];

let watchlist = [];

const WATCHLIST_STORAGE_KEY = "movieDiscoveryWatchlist";

const message = document.getElementById("message");
const moviesContainer = document.getElementById("movies");
const genreSelect = document.getElementById("genre");
const surpriseBox = document.getElementById("surpriseBox");
const searchInput = document.getElementById("searchInput");
const watchlistContainer = document.getElementById("watchlist");

document.getElementById("showAllBtn").addEventListener("click", showAllMovies);
document.getElementById("surpriseBtn").addEventListener("click", surpriseMovie);
genreSelect.addEventListener("change", filterMovies);
searchInput.addEventListener("input", filterMovies);
document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
  loadWatchlist();
  renderWatchlist();
  loadMovies();
}

function loadWatchlist() {
  const savedWatchlist = localStorage.getItem(WATCHLIST_STORAGE_KEY);

  if (savedWatchlist) {
    watchlist = JSON.parse(savedWatchlist);
  }
}

function saveWatchlist() {
  localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
}

function isMovieInWatchlist(movieTitle) {
  return watchlist.some(movie => movie.title === movieTitle);
}

function renderWatchlist() {
  watchlistContainer.innerHTML = "";

  if (watchlist.length === 0) {
    watchlistContainer.innerHTML = `<p class="watchlist-empty">No movies saved yet.</p>`;
    return;
  }

  watchlist.forEach(movie => {
    const item = document.createElement("div");
    item.className = "watchlist-item";

    item.innerHTML = `
      <div class="watchlist-movie-info">
        <strong>${movie.title}</strong>
        <span>${movie.genre}</span>
      </div>
      <button class="remove-watchlist-button" type="button">Remove</button>
    `;

    const removeButton = item.querySelector(".remove-watchlist-button");

    removeButton.addEventListener("click", () => {
      removeFromWatchlist(movie.title);
    });

    watchlistContainer.appendChild(item);
  });
}

function addToWatchlist(movieTitle) {
  if (isMovieInWatchlist(movieTitle)) {
    message.textContent = "This movie is already in your watchlist.";
    return;
  }

  const movieToAdd = allMovies.find(movie => movie.title === movieTitle);

  if (!movieToAdd) {
    message.textContent = "Movie could not be added.";
    return;
  }

  watchlist.push(movieToAdd);
  saveWatchlist();
  renderWatchlist();
  filterMovies();

  message.textContent = `${movieToAdd.title} added to your watchlist.`;
}

function removeFromWatchlist(movieTitle) {
  watchlist = watchlist.filter(movie => movie.title !== movieTitle);

  saveWatchlist();
  renderWatchlist();
  filterMovies();

  message.textContent = `${movieTitle} removed from your watchlist.`;
}

async function loadMovies() {
  try {
    message.textContent = "Loading...";
    surpriseBox.classList.add("hidden");
    moviesContainer.innerHTML = "";

    const response = await fetch("assets/data/movies.json");

    if (!response.ok) {
      throw new Error("Could not load movies.");
    }

    allMovies = await response.json();
    showMovies(allMovies);
    message.textContent = "Showing all movies!";
  } catch (error) {
    message.textContent = "There was a problem loading movies.";
    console.error(error);
  }
}

function showAllMovies() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

  genreSelect.value = "all";
  searchInput.value = "";
  surpriseBox.classList.add("hidden");
  showMovies(allMovies);
  message.textContent = "Showing all movies.";
}

function showMovies(movies) {
  moviesContainer.innerHTML = "";

  if (movies.length === 0) {
    moviesContainer.innerHTML = `<p>No movies found for this category.</p>`;
    return;
  }

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const isSaved = isMovieInWatchlist(movie.title);

    card.innerHTML = `
      <h3>${movie.title}</h3>
      <p class="genre">Genre: ${movie.genre}</p>
      <p>${movie.description}</p>
      <div class="card-actions">
        <button class="watchlist-button" type="button" ${isSaved ? "disabled" : ""}>
          ${isSaved ? "Saved" : "Add to Watchlist"}
        </button>
      </div>
    `;

    const watchlistButton = card.querySelector(".watchlist-button");

    if (!isSaved) {
      watchlistButton.addEventListener("click", () => {
        addToWatchlist(movie.title);
      });
    }

    watchlistButton.addEventListener("click", () => {
      addToWatchlist(movie.title);
});

moviesContainer.appendChild(card);
  });
}

function getFilteredMovies() {
  const selectedGenre = genreSelect.value;
  const searchQuery = searchInput.value.trim().toLowerCase();

  let filteredMovies = allMovies;

  if (selectedGenre !== "all") {
    filteredMovies = filteredMovies.filter(movie => movie.genre === selectedGenre);
  }

  if (searchQuery !== "") {
    filteredMovies = filteredMovies.filter(movie =>
      movie.title.toLowerCase().includes(searchQuery)
    );
  }

  return filteredMovies;
}

function filterMovies() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

  const filteredMovies = getFilteredMovies();

  showMovies(filteredMovies);

  if (filteredMovies.length === 0) {
    message.textContent = "No movies found. Try another search or genre.";
  } else if (genreSelect.value === "all" && searchInput.value.trim() === "") {
    message.textContent = "Showing all movies.";
  } else {
    message.textContent = `Showing ${filteredMovies.length} matching movie${filteredMovies.length === 1 ? "" : "s"}.`;
  }

  surpriseBox.classList.add("hidden");
}

function surpriseMovie() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

  const movieList = getFilteredMovies();

  if (movieList.length === 0) {
    message.textContent = "No movies found for the current filters.";
    surpriseBox.classList.add("hidden");
    return;
  }

  const randomIndex = Math.floor(Math.random() * movieList.length);
  const movie = movieList[randomIndex];

  surpriseBox.innerHTML = `
    <h2>Surprise Pick</h2>
    <p><strong>${movie.title}</strong></p>
    <p>${movie.description}</p>
  `;

  surpriseBox.classList.remove("hidden");
  message.textContent = "Movie selected for you!";
}