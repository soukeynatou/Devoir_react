import { useState } from "react";
import FilmList from "../components/FilmList";

function Films({ films, onToggleFavori, onDelete }) {
  const [search, setSearch] = useState("");

  const filtre = films.filter((film) =>
    film.titre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{filtre.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text">
          <i className="bi bi-search"></i>
        </span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par titre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setSearch("")}
        >
          Effacer
        </button>
      </div>

      <FilmList
        films={filtre}
        onToggleFavori={onToggleFavori}
        onDelete={onDelete}
      />
    </div>
  );
}

export default Films;