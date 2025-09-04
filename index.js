const express = require("express");
const app = express();
const port = 3001;

const data = {
  movies: [
    {
      id: "301",
      title: "Inception",
      director: "Christoper Nolan",
      genre: "Science Fiction",
      release_year: "2010",
      runtime_min: "148",
      rating: "8.8",
    },
    {
      id: "302",
      title: "The Shawshank Redemption",
      director: "frank darabont",
      genre: "Drama",
      release_year: "1994",
      runtime_min: "142",
      rating: "9.3",
    },
    {
      id: "303",
      title: "Pulp Fiction",
      director: "quentin tarantino",
      genre: "Crime",
      release_year: "1994",
      runtime_min: "154",
      rating: "8.9",
    },
    {
      id: "304",
      title: "The Dark Knight",
      director: "Christoper Nolan",
      genre: "Superhero",
      release_year: "2008",
      runtime_min: "152",
      rating: "9.0",
    },
    {
      id: "305",
      title: "Forrest Gump",
      director: "robert zemeckis",
      genre: "Drama",
      release_year: "1994",
      runtime_min: "142",
      rating: "8.8",
    },
    {
      id: "306",
      title: "The Matrix ",
      director: "lana and lilly wachowski",
      genre: "Science Fiction",
      release_year: "1999",
      runtime_min: "136",
      rating: "8.7",
    },
    {
      id: "307",
      title: "Fight Club",
      director: "david fincher",
      genre: "Drama",
      release_year: "1999",
      runtime_min: "1999",
      rating: "8.8",
    },
    {
      id: "308",
      title: "Interstellar",
      director: "Christoper Nolan",
      genre: "Science Fiction",
      release_year: "2014",
      runtime_min: "169",
      rating: "8.7",
    },
    {
      id: "309",
      title: "Goodfellas",
      director: "martin scorsese",
      genre: "Crime",
      release_year: "1990",
      runtime_min: "146",
      rating: "8.7",
    },
  ],
};

app.use("express.json()");

app.get("/api/developer", (req, res) => {
  res.status(200).json({ developer: "Regelou Conales", Program: "BSIT" });
});

app.listen(port, () => {
  console.log(`example app listening on port http://localhost:${port}`);
});
