const API = "http://localhost:3000/movies";
const movieList = document.getElementById("movie-list");
const search = document.getElementById("search");

// SHOW MOVIES
function getMovies() {
  fetch(API)
    .then(res => res.json())
    .then(movies => displayMovies(movies));
}

function displayMovies(movies) {
  movieList.innerHTML = "";
  movies.forEach(m => {
    movieList.innerHTML += `
      <div class="movie">
        <b>${m.title}</b> (${m.year}) - ${m.genre}
        <button onclick="deleteMovie(${m.id})">Delete</button>
      </div>
    `;
  });
}

getMovies();

// ADD MOVIE
document.getElementById("addBtn").onclick = function () {
  const newMovie = {
    title: document.getElementById("title").value,
    genre: document.getElementById("genre").value,
    year: Number(document.getElementById("year").value)
  };

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMovie)
  }).then(() => getMovies());
};

// DELETE MOVIE
function deleteMovie(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => getMovies());
}

// SEARCH
search.oninput = function () {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const result = data.filter(m =>
        m.title.toLowerCase().includes(search.value.toLowerCase())
      );
      displayMovies(result);
    });
};
