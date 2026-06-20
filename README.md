# Movie Discovery App

A responsive movie discovery app built with HTML, CSS, and vanilla JavaScript.

The app loads a local JSON library of 150 movie and series titles. Users can search, filter, sort, get random recommendations, and save titles to a watchlist that stays available after refreshing the page.

## Live Demo

https://maxbiriukov.github.io/movie-discovery-app/

## Features

* Browse 150 movie and series titles
* Search titles by name
* Filter by genre
* Filter by Movie or Series
* Filter by release period
* Sort by newest, oldest, A-Z, or Z-A
* Get a random recommendation based on the current filters
* Save titles to a watchlist
* Remove titles from the watchlist
* Keep the watchlist saved with localStorage
* Show saved states for titles already in the watchlist
* Display basic library statistics
* Responsive layout for desktop and mobile

## Technologies Used

* HTML
* CSS
* JavaScript
* JSON
* localStorage
* Git / GitHub
* GitHub Pages

## Project Structure

```text
movie-discovery-app/
  index.html
  README.md
  assets/
    css/
      main.css
    js/
      script.js
    data/
      movies.json
    img/
      favicon.ico
```

## How It Works

The app loads title data from `movies.json` using `fetch()`.

After the data is loaded, JavaScript stores it in an array and renders the cards dynamically. Search, filters, sorting, and random recommendations all use the same loaded data.

The watchlist uses `localStorage`, so saved titles stay in the browser after a page refresh.

## Notes

This is a portfolio project made to practice JavaScript, DOM rendering, filtering, sorting, and localStorage.

Movie and series titles are used as sample data. Some future release titles are included only as demo data and may change in real release schedules.

## Author

Maksim Biriukov
