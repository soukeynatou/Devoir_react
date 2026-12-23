import {Link} from "react-router-dom";
function Navbar({nombreFavoris}){
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <Link className="navbar-brand fw-bold" to={"/"}>
                    Ciné +
                </Link>
              <div className="navbar-nav d-flex flex-row gap-3">
                <Link className="nav-link" to={"/"}>
                    Accueil 
                </Link>
                   <Link className="nav-link" to={"/films"}>
                    Films
                </Link>
                   <Link className="nav-link" to={"/ajouter"}>
                    Ajouter
                </Link>
                   <Link className="nav-link" to={"/favoris"}>
                    Favoris ({nombreFavoris})
                </Link>
              </div>
            </div>
        </nav>
    );
}
export default Navbar;