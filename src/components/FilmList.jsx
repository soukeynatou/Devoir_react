import FilmCard from "./FilmCard";

function FilmList({ films, onToggleFavori, onDelete }) {
  if (films.length === 0) {
    return <p className="text-muted">Aucun film à afficher.</p>;
  }

  return (
    <div className="row">
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          onToggleFavori={onToggleFavori}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default FilmList;