# Movie Collection Display API

## About the Collection
This movie collection features a curated selection of timeless classics and modern blockbusters spanning drama, action, and science fiction genres. I've included iconic films that have shaped cinema history alongside recent hits that showcase cutting-edge storytelling and visual effects. The collection emphasizes quality filmmaking with a mix of critically acclaimed directors and groundbreaking narratives.

## Project Description
A Node.js and Express-based API that serves movie data through RESTful endpoints, accompanied by a simple web interface for browsing the collection. Built with JavaScript, HTML, and CSS for a clean, responsive user experience.

Technologies used: Node.js, Express.js, HTML, CSS, JavaScript

## Genres Available
- Drama
- Sci-Fi
- Action

## Project Structure
```
movie-collection-api/
├── server.js              # Main Express server file
├── public/
│   └── index.html         # Frontend movie collection page
├── package.json           # Project dependencies and scripts
├── README.md              # Project documentation
└── .gitignore            # Git ignore file
```

## API Documentation

### GET /movies
**Description:** Returns a list of all movies in the collection.

**Sample Response:**
```json
[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  },
  {
    "id": 2,
    "title": "Inception",
    "genre": "Sci-Fi",
    "releaseYear": 2010,
    "isClassic": false,
    "director": "Christopher Nolan"
  }
]
```

### GET /movies/classics
**Description:** Returns only the classic movies (released before 2000).

**Sample Response:**
```json
[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  },
  {
    "id": 3,
    "title": "The Godfather",
    "genre": "Drama",
    "releaseYear": 1972,
    "isClassic": true,
    "director": "Francis Ford Coppola"
  }
]
```

### GET /movies/genres
**Description:** Returns all unique genres with their movie counts.

**Sample Response:**
```json
{
  "genres": [
    {
      "name": "Drama",
      "movieCount": 3
    },
    {
      "name": "Sci-Fi",
      "movieCount": 2
    },
    {
      "name": "Action",
      "movieCount": 3
    }
  ]
}
```

## Installation & Setup Instructions

1. **Clone the repository:**
   ```
   git clone https://github.com/NabhanVNazar/movie-collection-api.git
   ```

2. **Navigate to the project directory:**
   ```
   cd movie-collection-api
   ```

3. **Install dependencies:**
   ```
   npm install
   ```

4. **Start the server:**
   ```
   node server.js
   ```

5. **Access the application:**
   - Frontend: Open http://localhost:3000 in your browser
   - API endpoints:
     - http://localhost:3000/movies
     - http://localhost:3000/movies/classics
     - http://localhost:3000/movies/genres

## Features
- RESTful API with three GET endpoints for movie data
- In-memory data storage with 8 diverse movies
- Frontend interface with dynamic data fetching
- Visual distinction for classic movies
- Responsive design with clean CSS styling
- Error handling in API requests
- Genre-based movie counting and display

## GitHub Repository Link
[https://github.com/NabhanVNazar/movie-collection-api](https://github.com/NabhanVNazar/movie-collection-api)

## Author Information
Nabhan
