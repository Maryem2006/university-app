import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";

function Etudiants() {
  const { etudiants, ajouterEtudiant, supprimerEtudiant, modifierPrenom } =
    useContext(StudentContext);
  const [filtre, setFiltre] = useState("");

  const etudiantsFiltres = etudiants.filter((e) =>
    (e.filiere || "").toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <>
      <StudentForm onAjouterEtudiant={ajouterEtudiant} />

      <div className="toolbar">
        <input
          type="text"
          placeholder="Filtrer par filière..."
          value={filtre}
          onChange={(e) => setFiltre(e.target.value)}
        />
      </div>

      <div className="container">
        {etudiantsFiltres.length === 0 && <p>Aucun étudiant trouvé.</p>}

        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={() => supprimerEtudiant(etudiant.id)}
            onModifier={(nouveauPrenom) =>
              modifierPrenom(etudiant.id, nouveauPrenom)
            }
          />
        ))}
      </div>
    </>
  );
}

export default Etudiants;