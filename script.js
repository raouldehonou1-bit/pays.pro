function rechercherPays() {
    let input = document.getElementById("nomPays").value.trim().toLowerCase();

    if (input === "") {
        alert("Veuillez entrer un pays !");
        return;
    }

    // On affiche le loader
    document.getElementById("loader").style.display = "block";
    // On grise légèrement la zone pendant la recherche
    document.getElementById("zoneResultats").style.opacity = "0.5";

    fetch("https://restcountries.com/v3.1/translation/" + encodeURIComponent(input))
        .then(reponse => {
            if (reponse.ok) {
                return reponse.json();
            }
            throw new Error("Pays introuvable.");
        })
       .then(data => {
            // 🎯 RECHERCHE DE LA CORRESPONDANCE EXACTE
            // On fouille dans le tableau 'data' reçu pour trouver le pays qui s'appelle exactement comme l'input
            let paysExact = data.find(pays => {
                let nomFr = pays.translations?.fra?.common?.toLowerCase() || "";
                let nomEn = pays.name.common?.toLowerCase() || "";
                return nomFr === input || nomEn === input;
            });

            // On rend notre bloc de résultats visible dans le HTML
            document.getElementById("zoneResultats").style.display = "block";

            // Si on a trouvé le pays exact, on l'affiche
            if (paysExact) {
                afficherDonnees(paysExact);
            } else {
                // Sinon par sécurité, on affiche le tout premier résultat de la liste
                afficherDonnees(data[0]);
            }
        })
        .catch(erreur => {
            console.error(erreur);
            alert("Oups ! Ce pays est introuvable. Vérifiez l'orthographe.");
        })
        .finally(() => {
            // Fin du chargement
            document.getElementById("loader").style.display = "none";
            document.getElementById("zoneResultats").style.opacity = "1";
        });
}

function afficherDonnees(info) {
    let nomEnFrancais = info.translations?.fra?.common || info.name.common;
    
    // Remplissage des textes
    document.getElementById("nom").textContent = nomEnFrancais;
    document.getElementById("capitale").textContent = info.capital ? info.capital[0] : "Non disponible";
    document.getElementById("population").textContent = info.population.toLocaleString() + " habitants";
    document.getElementById("region").textContent = info.region;
    document.getElementById("sous-region").textContent = info.subregion || "Non disponible";
    document.getElementById("langue").textContent = info.languages ? Object.values(info.languages).join(", ") : "Non disponible";

    // Devises
    if (info.currencies) {
        let cleMonnaie = Object.keys(info.currencies)[0];
        let nomMonnaie = info.currencies[cleMonnaie].name;
        let symboleMonnaie = info.currencies[cleMonnaie].symbol || "";
        document.getElementById("devise").textContent = `${nomMonnaie} (${symboleMonnaie})`;
    } else {
        document.getElementById("devise").textContent = "Non disponible";
    }

    // Image du drapeau
    document.getElementById("drapeau").src = info.flags.png;
    document.getElementById("drapeau").alt = "Drapeau : " + nomEnFrancais;
}
