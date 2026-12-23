function FilmCard({ film, onToggleFavori, onDelete }) {
  const imageSrc =
    film.image && film.image.trim() !== ""
      ? film.image
      : "https://placehold.co/300x400?text=Film";

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={imageSrc}
          className="card-img-top"
          alt={film.titre}
          style={{ height: "320px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{film.titre}</h5>
          <p className="card-text mb-1">
            <strong>Réalisateur :</strong> {film.realisateur}
          </p>
          <p className="card-text mb-1">
            <strong>Année :</strong> {film.annee}
          </p>
          <p className="card-text mb-1">
            <strong>Genre :</strong> {film.genre}
          </p>
          <p className="card-text mb-3">
            <strong>Note :</strong> {film.note} / 10
          </p>

          <div className="mt-auto d-flex gap-2">
            <button
              type="button"
              className={
                film.favori
                  ? "btn btn-warning btn-sm flex-fill"
                  : "btn btn-outline-warning btn-sm flex-fill"
              }
              onClick={() => onToggleFavori(film.id)}
            >
              {film.favori ? "Retirer" : "Favori"}
            </button>

            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(film.id)}
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilmCard;