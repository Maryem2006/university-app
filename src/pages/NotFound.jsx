import { Link } from "react-router-dom";
import "./Pages.css";

function NotFound() {
  return (
    <section className="page-section">
      <h2>Page introuvable</h2>
      <p>L'adresse demandée n'existe pas.</p>
      <Link className="btn btn-link" to="/">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;