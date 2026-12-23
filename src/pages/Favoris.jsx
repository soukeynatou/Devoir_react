import FilmList from "../components/FilmList";

function Favoris({ films, onToggleFavori, onDelete }) {
  const filmsFavoris = films.filter((film) => film.favori);

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      <FilmList
        films={filmsFavoris}
        onToggleFavori={onToggleFavori}
        onDelete={onDelete}
      />
    </div>
  );
}

export default Favoris;