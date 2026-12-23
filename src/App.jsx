import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const filmsInitiaux = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception",
    favori: false
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic",
    favori: false
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar",
    favori: false
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight",
    favori: false
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator",
    favori: false
  }
];

function App() {
  const [films, setFilms] = useState(filmsInitiaux);

  function ajouterFilm(nouveauFilm) {
    setFilms((prev) => [...prev, nouveauFilm]);
  }

  function toggleFavori(id) {
    setFilms((prev) =>
      prev.map((film) =>
        film.id === id ? { ...film, favori: !film.favori } : film
      )
    );
  }

  function supprimerFilm(id) {
    setFilms((prev) => {
      const index = prev.findIndex((film) => film.id === id);
      if (index === -1) {
        return prev;
      }
      return prev.slice(0, index).concat(prev.slice(index + 1));
    });
  }

  const nombreFavoris = films.filter((film) => film.favori).length;

  return (
    <BrowserRouter>
      <Navbar nombreFavoris={nombreFavoris} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Accueil nbrFilms={films.length} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                onToggleFavori={toggleFavori}
                onDelete={supprimerFilm}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAdd={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                onToggleFavori={toggleFavori}
                onDelete={supprimerFilm}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;