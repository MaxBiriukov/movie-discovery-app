let allMovies = [];

const message = document.getElementById("message");
const moviesContainer = document.getElementById("movies");
const genreSelect = document.getElementById("genre");
const surpriseBox = document.getElementById("surpriseBox");
const searchInput = document.getElementById("searchInput");

document.getElementById("showAllBtn").addEventListener("click", showAllMovies);
document.getElementById("surpriseBtn").addEventListener("click", surpriseMovie);
genreSelect.addEventListener("change", filterMovies);
searchInput.addEventListener("input", filterMovies);
document.addEventListener("DOMContentLoaded", loadMovies);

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

    card.innerHTML = `
      <h3>${movie.title}</h3>
      <p class="genre">Genre: ${movie.genre}</p>
      <p>${movie.description}</p>
    `;

    moviesContainer.appendChild(card);
  });
}

function filterMovies() {
  if (allMovies.length === 0) {
    message.textContent = "Movies are still loading. Please try again.";
    return;
  }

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

  showMovies(filteredMovies);

  if (filteredMovies.length === 0) {
    message.textContent = "No movies found. Try another search or genre.";
  } else if (selectedGenre === "all" && searchQuery === "") {
    message.textContent = "Showing all movies.";
  } else {
    message.textContent = `Showing ${filteredMovies.length}
     matching movie${filteredMovies.length === 1 ? "" : "s"}.`;
  }

  surpriseBox.classList.add("hidden");
}

function surpriseMovie() {
  if (allMovies.length === 0) {
    message.textContent = "Please load movies first.";
    return;
  }

  const selectedGenre = genreSelect.value;
  const searchQuery = searchInput.value.trim().toLowerCase();

  let movieList = allMovies;

  if (selectedGenre !== "all") {
    movieList = allMovies.filter(movie => movie.genre === selectedGenre);
  }

  if (searchQuery !== "") {
  movieList = movieList.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery));
  }

  if (movieList.length === 0) {
    message.textContent = "No movies found for this category.";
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