import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./Pages.css";

function Home() {
  const { etudiants } = useContext(StudentContext);

  return (
    <section className="page-section">
      <h2>Bienvenue sur le Portail Universitaire</h2>
      <p>
        Cette application permet de gérer les étudiants de la section GLSI 2 :
        consulter, ajouter, modifier, supprimer et filtrer les fiches.
      </p>
      <p className="stat">{etudiants.length} étudiant(s) enregistré(s)</p>
      <Link className="btn btn-link" to="/etudiants">
        Voir les étudiants
      </Link>
    </section>
  );
}

export default Home;