let allMovies = [];

let watchlist = [];

const WATCHLIST_STORAGE_KEY = "movieDiscoveryWatchlist";

const message = document.getElementById("message");
const moviesContainer = document.getElementById("movies");
const libraryStats = document.getElementById("libraryStats");
const genreSelect = document.getElementById("genre");
const typeFilter = document.getElementById("typeFilter");
const yearFilter = document.getElementById("yearFilter");
const surpriseBox = document.getElementById("surpriseBox");
const searchInput = document.getElementById("searchInput");
const sortFilter = document.getElementById("sortFilter");
const watchlistContainer = document.getElementById("watchlist");

document.getElementById("showAllBtn").addEventListener("click", showAllMovies);
document.getElementById("surpriseBtn").addEventListener("click", surpriseMovie);
genreSelect.addEventListener("change", filterMovies);
typeFilter.addEventListener("change", filterMovies);
yearFilter.addEventListener("change", filterMovies);
searchInput.addEventListener("input", filterMovies);
document.addEventListener("DOMContentLoaded", initializeApp);
sortFilter.addEventListener("change", filterMovies);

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

function matchesYearFilter(movieYear, selectedYearFilter) {
  if (selectedYearFilter === "all") {
    return true;
  }

  if (selectedYearFilter === "before-2000") {
    return movieYear < 2000;
  }

  if (selectedYearFilter === "2000s") {
    return movieYear >= 2000 && movieYear <= 2009;
  }

  if (selectedYearFilter === "2010s") {
    return movieYear >= 2010 && movieYear <= 2019;
  }

  if (selectedYearFilter === "2020s") {
    return movieYear >= 2020 && movieYear <= 2029;
  }

  if (selectedYearFilter === "2026") {
    return movieYear === 2026;
  }

  return true;
}

function renderWatchlist() {
  watchlistContainer.innerHTML = "";

  if (watchlist.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "watchlist-empty";
    emptyMessage.textContent = "No movies saved yet.";

    watchlistContainer.appendChild(emptyMessage);
    return;
  }

  watchlist.forEach(movie => {
    const item = document.createElement("div");
    item.className = "watchlist-item";

    const movieInfo = document.createElement("div");
    movieInfo.className = "watchlist-movie-info";

    const title = document.createElement("strong");
    title.textContent = movie.title;

    const genre = document.createElement("span");
    genre.textContent = movie.genre;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-watchlist-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      removeFromWatchlist(movie.title);
    });

    movieInfo.appendChild(title);
    movieInfo.appendChild(genre);

    item.appendChild(movieInfo);
    item.appendChild(removeButton);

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
    renderLibraryStats();
    filterMovies();
  } catch (error) {
    message.textContent = "There was a problem loading movies.";
    console.error(error);
  }
}

function renderLibraryStats() {
  libraryStats.innerHTML = "";

  const totalTitles = allMovies.length;
  const genreCount = new Set(allMovies.map(movie => movie.genre)).size;
  const newReleaseCount = allMovies.filter(movie => movie.year === 2026).length;

  const stats = [
    `${totalTitles} Titles`,
    `${genreCount} Genres`,
    `${newReleaseCount} New in 2026`
  ];

  stats.forEach(statText => {
    const stat = document.createElement("span");
    stat.className = "library-stat";
    stat.textContent = statText;

    libraryStats.appendChild(stat);
  });
}

function showAllMovies() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

  genreSelect.value = "all";
  typeFilter.value = "all";
  yearFilter.value = "all";
  sortFilter.value = "default";
  searchInput.value = "";

  filterMovies();
}

function getGenreClass(genre) {
  return `genre-${genre.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function showMovies(movies) {
  moviesContainer.innerHTML = "";

  if (movies.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No movies found.";

    moviesContainer.appendChild(emptyMessage);
    return;
  }

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const metadata = document.createElement("p");
    metadata.className = "movie-meta";
    metadata.textContent = `${movie.year} • ${movie.type}`;

    const genre = document.createElement("span");
    genre.className = `genre-badge ${getGenreClass(movie.genre)}`;
    genre.textContent = movie.genre;

    const description = document.createElement("p");
    description.textContent = movie.description;

    const cardActions = document.createElement("div");
    cardActions.className = "card-actions";

    const watchlistButton = document.createElement("button");
    watchlistButton.className = "watchlist-button";
    watchlistButton.type = "button";

    const isSaved = isMovieInWatchlist(movie.title);

    watchlistButton.textContent = isSaved ? "Saved" : "Add to Watchlist";
    watchlistButton.disabled = isSaved;

    if (!isSaved) {
      watchlistButton.addEventListener("click", () => {
        addToWatchlist(movie.title);
      });
    }

    cardActions.appendChild(watchlistButton);

    card.appendChild(title);
    card.appendChild(metadata);
    card.appendChild(genre);
    card.appendChild(description);
    card.appendChild(cardActions);

    moviesContainer.appendChild(card);
  });
}

function sortMovies(movies) {
  const selectedSort = sortFilter.value;
  const sortedMovies = [...movies];

  if (selectedSort === "newest") {
    sortedMovies.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  }

  if (selectedSort === "oldest") {
    sortedMovies.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  }

  if (selectedSort === "title-asc") {
    sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (selectedSort === "title-desc") {
    sortedMovies.sort((a, b) => b.title.localeCompare(a.title));
  }

  return sortedMovies;
}

function getFilteredMovies() {
  const selectedGenre = genreSelect.value;
  const selectedType = typeFilter.value;
  const selectedYearFilter = yearFilter.value;
  const searchQuery = searchInput.value.trim().toLowerCase();

  let filteredMovies = allMovies;

  if (selectedGenre !== "all") {
    filteredMovies = filteredMovies.filter(movie => movie.genre === selectedGenre);
  }

  if (selectedType !== "all") {
    filteredMovies = filteredMovies.filter(movie => movie.type === selectedType);
  }

  if (selectedYearFilter !== "all") {
    filteredMovies = filteredMovies.filter(movie =>
      matchesYearFilter(movie.year, selectedYearFilter)
    );
  }

  if (searchQuery !== "") {
    filteredMovies = filteredMovies.filter(movie =>
      movie.title.toLowerCase().includes(searchQuery)
    );
  }

  return sortMovies(filteredMovies);
}

function updateResultsMessage(filteredMovies) {
  const totalTitles = allMovies.length;

  const hasActiveFilters =
    genreSelect.value !== "all" ||
    typeFilter.value !== "all" ||
    yearFilter.value !== "all" ||
    searchInput.value.trim() !== "";

  if (filteredMovies.length === 0) {
    message.textContent = "No titles found. Try another search, genre, type, or year.";
    return;
  }

  if (!hasActiveFilters) {
    message.textContent = `Showing all ${totalTitles} titles.`;
    return;
  }

  message.textContent = `Showing ${filteredMovies.length} of ${totalTitles} titles.`;
}

function filterMovies() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

  const filteredMovies = getFilteredMovies();

  showMovies(filteredMovies);
  updateResultsMessage(filteredMovies);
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

  surpriseBox.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "Surprise Pick";

  const titleParagraph = document.createElement("p");
  const titleStrong = document.createElement("strong");
  titleStrong.textContent = movie.title;
  titleParagraph.appendChild(titleStrong);

  const description = document.createElement("p");
  description.textContent = movie.description;

  surpriseBox.appendChild(heading);
  surpriseBox.appendChild(titleParagraph);
  surpriseBox.appendChild(description);

  surpriseBox.classList.remove("hidden");
  message.textContent = "Movie selected for you!";
}