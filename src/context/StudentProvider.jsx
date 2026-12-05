import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants([...etudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  }

  function modifierPrenom(id, nouveauPrenom) {
    setEtudiants(
      etudiants.map((e) =>
        e.id === id ? { ...e, prenom: nouveauPrenom } : e
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierPrenom,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}