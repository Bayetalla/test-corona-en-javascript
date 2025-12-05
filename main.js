// Utilitaire : demande une réponse oui/non et valide
function askYesNo(question) {
  while (true) {
    const input = prompt(`${question} (oui/non)`)?.trim().toLowerCase();
    if (input === "oui" || input === "non") return input === "oui";
    alert("Réponse invalide. Merci d'écrire 'oui' ou 'non'.");
  }
}

(function runSymptomCheck() {
  let score = 0;

  // 1) Fièvre
  const hasFever = askYesNo("Avez-vous de la fièvre ?");
  if (hasFever) score += 20;

  // 2) Vomissements (si fièvre)
  if (hasFever) {
    const hasVomit = askYesNo("Avez-vous des vomissements ?");
    if (hasVomit) score += 20;
  }

  // 3) Diarrhée
  const hasDiarrhea = askYesNo("Avez-vous de la diarrhée ?");
  if (hasDiarrhea) score += 20;

  // 4) Maux de tête
  const hasHeadache = askYesNo("Avez-vous des maux de tête ?");
  if (hasHeadache) score += 20;

  // 5) Toux
  const hasCough = askYesNo("Toussez-vous ?");
  if (hasCough) score += 20;

  // Résultat
  alert(`Votre pourcentage de symptômes est de ${score}%.`);

  // Message informatif (général)
  if (score >= 60) {
    alert(
      "Si vous êtes préoccupé par vos symptômes, envisagez de parler à un professionnel de santé."
    );
  }
})();
