import { useState } from "react";

const vide = {
  titre: "",
  realisateur: "",
  annee: "",
  genre: "",
  note: "",
  image: ""
};

function AjouterFilm({ onAdd }) {
  const [form, setForm] = useState(vide);
  const [mes, setMes] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nouveauFilm = {
      id: Date.now(),
      titre: form.titre.trim(),
      realisateur: form.realisateur.trim(),
      annee: Number(form.annee),
      genre: form.genre,
      note: Number(form.note),
      image: form.image.trim(),
      favori: false
    };

    onAdd(nouveauFilm);
    setForm(vide);
    setMes("Film ajouté avec succès !");
  }

  function handleReset() {
    setForm(vide);
    setMes("");
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>

        {mes && <div className="alert alert-success">{mes}</div>}

        <form className="card card-body shadow-sm" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input
              className="form-control"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input
              className="form-control"
              name="realisateur"
              value={form.realisateur}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input
                type="number"
                min="1888"
                max="2100"
                className="form-control"
                name="annee"
                value={form.annee}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input
                type="number"
                min="0"
                max="10"
                className="form-control"
                name="note"
                value={form.note}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select
              className="form-select"
              name="genre"
              value={form.genre}
              onChange={handleChange}
              required
            >
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">URL de l'affiche (facultatif)</label>
            <input
              type="url"
              className="form-control"
              name="image"
              placeholder="https://..."
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              Enregistrer
            </button>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={handleReset}
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AjouterFilm;