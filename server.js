const express = require('express');
const app = express();
const port = 3000;

// In-memory movie data
const movies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    genre: "Drama",
    releaseYear: 1994,
    isClassic: true,
    director: "Frank Darabont"
  },
  {
    id: 2,
    title: "Inception",
    genre: "Sci-Fi",
    releaseYear: 2010,
    isClassic: false,
    director: "Christopher Nolan"
  },
  {
    id: 3,
    title: "The Godfather",
    genre: "Drama",
    releaseYear: 1972,
    isClassic: true,
    director: "Francis Ford Coppola"
  },
  {
    id: 4,
    title: "The Dark Knight",
    genre: "Action",
    releaseYear: 2008,
    isClassic: false,
    director: "Christopher Nolan"
  },
  {
    id: 5,
    title: "Pulp Fiction",
    genre: "Drama",
    releaseYear: 1994,
    isClassic: true,
    director: "Quentin Tarantino"
  },
  {
    id: 6,
    title: "Interstellar",
    genre: "Sci-Fi",
    releaseYear: 2014,
    isClassic: false,
    director: "Christopher Nolan"
  },
  {
    id: 7,
    title: "Mad Max: Fury Road",
    genre: "Action",
    releaseYear: 2015,
    isClassic: false,
    director: "George Miller"
  },
  {
    id: 8,
    title: "Die Hard",
    genre: "Action",
    releaseYear: 1988,
    isClassic: true,
    director: "John McTiernan"
  }
];

// Middleware to serve static files
app.use(express.static('public'));

// GET /movies - Returns all movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// GET /movies/classics - Returns only classic movies
app.get('/movies/classics', (req, res) => {
  const classics = movies.filter(movie => movie.isClassic);
  res.json(classics);
});

// GET /movies/genres - Returns genres with movie counts
app.get('/movies/genres', (req, res) => {
  const genreCounts = movies.reduce((acc, movie) => {
    const genre = acc.find(g => g.name === movie.genre);
    if (genre) {
      genre.movieCount++;
    } else {
      acc.push({ name: movie.genre, movieCount: 1 });
    }
    return acc;
  }, []);
  res.json({ genres: genreCounts });
});

// Start server
app.listen(port, () => {
  console.log(`Movie Collection API server running at http://localhost:${port}`);
});
