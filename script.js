let plantes = [];

let idmodification = null;


const formAjouter = document.getElementById("plant-form");
const section_cartes = document.getElementById("section_cartes")
const message_conseil = document.getElementById("message_conseil");
const btn_reinitialiser = document.getElementById("btn-reinitialiser");
const input_rechercherplante = document.getElementById("input_rechercher");
const select_categorie = document.getElementById("select_filtrage");
const select_trier = document.getElementById("trierplantes");
const vide = document.getElementById("vide");
const bouton_ouvrir = document.getElementById("bouton_ouvrir");
const bouton_fermer = document.getElementById("bouton_fermer");
const dialog_ajout = document.getElementById("dialog_ajouter");
const input_rechercher = document.getElementById("input_rechercher");
const select_filtrage = document.getElementById("select_filtrage");
const select_trierplantes = document.getElementById("trierplantes");
const submition = document.getElementById("bouton_ajouter");
const nom = document.getElementById("nom");
const quantite = document.getElementById("quantité");
const prix = document.getElementById("prix");
const nom_scientifique = document.getElementById("nom-scientifique");
const loading = document.getElementById("meteo-loading");
const erreur = document.getElementById("meteo-erreur");
const temperature = document.getElementById("temperature-ville");
const content = document.getElementById("")
const nomville = document.getElementById("ville");
const vent = document.getElementById("vitesse_vent");
const pluie = document.getElementById("pluie");
const humidite = document.getElementById("Humidite");
const btn_rechercher = document.getElementById("meteo-search");
const input_ville = document.getElementById("inputrecherche");

bouton_ouvrir.addEventListener("click", () => {
    dialog_ajout.showModal();
})

bouton_fermer.addEventListener("click", () => {
    document.getElementById("nom").disabled = false;
    document.getElementById("nom-scientifique").disabled = false;
    document.getElementById("exposition").disabled = false;
    document.getElementById("quantité").disabled = false;
    document.getElementById("image").disabled = false;

    formAjouter.reset();
    dialog_ajout.close();
    idmodification = null;
})



async function chargerdata() {
    try {
        const reponse = await fetch("./data/plants.json")
        const data = await reponse.json();
        
        plantes = data.plants
        
    } catch (erreur) {
        console.error("Erreur :", erreur);
    }
}
await chargerdata()


function afficherCartes(data) {
    section_cartes.innerHTML = "";
    if(data.length == 0){
        vide.hidden = false
    }
    vide.hidden = true;
    data.forEach((plante) => {
        const carte = document.createElement("article")
        carte.className = "bg-white rounded-2xl p-3 flex flex-col gap-3";

        const img = document.createElement("img");
        img.src = plante.image || "https://img.magnific.com/vecteurs-premium/aucune-photo-disponible-icone-vectorielle-symbole-image-par-defaut-image-bientot-disponible-pour-site-web-application-mobile_87543-14040.jpg";
        img.alt = plante.name;
        img.className = "h-[140px] w-full rounded-xl";

        const nom = document.createElement("h3");
        nom.className = "font-semibold";
        nom.textContent = plante.name;

        const categorie = document.createElement("span");
        categorie.textContent = "Stock : " + plante.quantity;

        if (plante.quantity < 5) {
            categorie.className = "text-sm w-fit text-red-700 bg-red-100 border border-red-500 rounded-full px-2 py-0.5";
        } else {
            categorie.className = "text-sm w-fit";
        }
        const prix = document.createElement("p");
        prix.className = "font-semibold";
        prix.textContent = plante.price + " DH";

        const stock = document.createElement("p");
        stock.className = "text-sm";
        stock.textContent = "Stock : " + plante.quantity;

        const btnModifier = document.createElement("button");
        btnModifier.className = "flex-1 rounded-lg border border-gray-300 py-1.5 text-sm";
        btnModifier.textContent = "Modifier";
        btnModifier.addEventListener("click", () => {
            remplirformulaire(plante.id);
        })

        const btnSupprimer = document.createElement("button");
        btnSupprimer.className = "flex-1 rounded-lg bg-red-100 text-red-700 py-1.5 text-sm";
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.addEventListener("click", () => {
            supprimer(plante.id)
        })

        const boutons = document.createElement("div");
        boutons.className = "flex gap-2";
        boutons.append(btnModifier, btnSupprimer);

        carte.append(img, nom, categorie, prix, stock, boutons);
        section_cartes.append(carte);

    })
}
afficherCartes(plantes);

function ajouterplante() {
    const nouvelleplante = {
        id: Date.now(),
        name: document.getElementById("nom").value,
        scientificName: document.getElementById("nom-scientifique").value,
        category: document.getElementById("categorie").value,
        exposition: document.getElementById("exposition").value,
        watering: document.getElementById("arrosage").value,
        quantity: Number(document.getElementById("quantité").value),
        price: Number(document.getElementById("prix").value),
        image: document.getElementById("image").value
    }
    plantes.unshift(nouvelleplante);
    afficherCartes(plantes)
    dialog_ajout.close()
}

function remplirformulaire(id) {
    const plante = plantes.find((p) => p.id === id);
    idmodification = id;
    document.getElementById("nom").value = plante.name;
    document.getElementById("nom-scientifique").value = plante.scientificName;
    document.getElementById("categorie").value = plante.category;
    document.getElementById("exposition").value = plante.exposition;
    document.getElementById("arrosage").value = plante.watering;
    document.getElementById("quantité").value = plante.quantity;
    document.getElementById("prix").value = plante.price;
    document.getElementById("image").value = plante.image;

    document.getElementById("titre_form").textContent = "Modifier la plante";
    document.getElementById("bouton_ajouter").textContent = "Enregistrer";

    document.getElementById("nom").disabled = true;
    document.getElementById("nom-scientifique").disabled = true;
    document.getElementById("exposition").disabled = true;
    document.getElementById("image").disabled = true;



    dialog_ajout.showModal();

}

function modifiercarte(id) {
    const plante = plantes.find((p) => p.id === id)
    plante.category = document.getElementById("categorie").value;
    plante.watering = document.getElementById("arrosage").value;
    plante.quantite = document.getElementById("quantité").value;
    plante.price = document.getElementById("prix").value;

    document.getElementById("nom").disabled = false;
    document.getElementById("nom-scientifique").disabled = false;
    document.getElementById("exposition").disabled = false;
    document.getElementById("quantité").disabled = false;
    document.getElementById("image").disabled = false;


    idmodification = null;
    dialog_ajout.close()

}

submition.addEventListener("click", (e) => {
    e.preventDefault();
    if (validationAjouter() === false) {
        return
    }
    if (idmodification === null) {
        ajouterplante();
    } else {
        modifiercarte(idmodification)
    }
    calculerIndicateurs()
    afficherCartes(plantes)

    formAjouter.reset(); 

})

const regexNom = /^[A-Za-zÀ-ÿ ]+$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+([.,]\d+)?$/;
const regexImage = /^$|^https?:\/\/\S+$/;

function validationAjouter() {
    let valide = true;
    const nom = document.getElementById("nom")
    if (regexNom.test(nom.value) === false) {
        document.getElementById("nom-error").textContent = "Entrer les lettres seulement";
        valide = false
    } else {
        document.getElementById("nom-error").textContent = "";
    }

    const nom_scientifique = document.getElementById("nom-scientifique");
    if (regexNom.test(nom_scientifique.value) === false) {
        document.getElementById("nom-scientifique-error").textContent = "Entrer les lettres seulement";
        valide = false
    } else {
        document.getElementById("nom-error").textContent = "";
    }

    const categorie = document.getElementById("categorie");
    if (categorie.value === "") {
        document.getElementById("categorie-error").textContent = "Choisissez une catégorie";
        valide = false
    } else {
        document.getElementById("categorie-error").textContent = "";
    }

    const exposition = document.getElementById("exposition")
    if (exposition.value === "") {
        document.getElementById("exposition-error").textContent = "Choisissez une exposition";
        valide = false
    } else {
        document.getElementById("exposition-error").textContent = "";
    }

    const quantite = document.getElementById("quantité");
    if (regexQuantite.test(quantite.value) === false) {
        document.getElementById("quantite-error").textContent = "Nombre entier positif seulement";
        valide = false
    } else {
        document.getElementById("quantite-error").textContent = "";
    }

    const prix = document.getElementById("prix");

    if (regexPrix.test(prix.value) === false) {
        document.getElementById("prix-error").textContent = "Prix invalide (ex : 45 ou 45,50)";
        valide = false
    } else {
        document.getElementById("prix-error").textContent = "";
    }

    const image = document.getElementById("image");

    if (regexImage.test(image.value.trim()) === false) {
        document.getElementById("image-error").textContent = "Entrez un lien valide (https://...)";
        valide = false
    } else {
        document.getElementById("image-error").textContent = "";
    }
    return valide

}

nom.addEventListener("input", () => {
    console.log("loubna")
    if (regexNom.test(nom.value) === false && nom.value) {
        document.getElementById("nom-error").textContent = "Entrer les lettres seulement";
    } else {
        document.getElementById("nom-error").textContent = "";
    }
})
quantite.addEventListener("input", () => {
    if (regexQuantite.test(quantite.value) === false && quantite.value) {
        document.getElementById("quantite-error").textContent = "Nombre entier positif seulement";
    } else {
        document.getElementById("quantite-error").textContent = "";
    }
})
prix.addEventListener("click", () => {
    if (regexPrix.test(prix.value) === false && prix.value) {
        console.log("loubna zwina")
        document.getElementById("prix-error").textContent = "Prix invalide (ex : 45 ou 45,50)";
    } else {
        document.getElementById("prix-error").textContent = "";
    }
})
nom_scientifique.addEventListener("click", () => {
    if (regexNom.test(nom_scientifique.value) === false && nom_scientifique.value) {
        document.getElementById("nom-scie ntifique-error").textContent = "Entrer les lettres seulement";
    } else {
        document.getElementById("nom-scientifique-error").textContent = "";
    }

})

function supprimer(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if (confirmation) {
        plantes = plantes.filter((plante) => plante.id !== id)
        filtragesplantes()
        calculerIndicateurs()
    }

}

function filtragesplantes() {
    const plantesfiltrer = plantes.filter((plante) => {

        const rechercher = plante.name.toLowerCase().includes(input_rechercher.value.trim().toLowerCase());
        console.log(rechercher)
        let filter_Categorie

        if (select_filtrage.value === "tout_categorie") {
            filter_Categorie = true;

        } else {
            filter_Categorie = plante.category === select_filtrage.value;
        }
        return rechercher && filter_Categorie;

    })
    trierPlantes(plantesfiltrer);
}

function trierPlantes(copie_plantes) {
    const trier_plantes = select_trierplantes.value;
    if (trier_plantes === "AZ") {
        copie_plantes.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (trier_plantes === "ZA") {
        copie_plantes.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (trier_plantes === "prix-CR") {
        copie_plantes.sort((a, b) => a.price - b.price)
    }
    else if (trier_plantes === "prix-DEC") {
        copie_plantes.sort((a, b) => b.price - a.price)
    } else if (trier_plantes === "stock") {
        copie_plantes.sort((a, b) => a.quantity - b.quantity)
    }

    afficherCartes(copie_plantes)
}


input_rechercher.addEventListener("input", () => {
    filtragesplantes()
})


select_filtrage.addEventListener("change", () => {
    filtragesplantes()
})

select_trierplantes.addEventListener("change", () => {
    filtragesplantes()
})

btn_reinitialiser.addEventListener("click", () => {
    input_rechercherplante.value = "";
    select_categorie.value = "";
    select_trier.value = "";
    afficherCartes(plantes);
})



function calculerIndicateurs() {
    const nombre_références = plantes.filter((plante) => plante.quantity !== 0);

    const globale_stock = plantes.reduce((total, plante) => total + plante.quantity, 0);

    const prix_total = plantes.reduce((total, plante) => total + plante.price * plante.quantity, 0);

    document.getElementById("nombre_référence").textContent = nombre_références.length;
    document.getElementById("global_stock").textContent = globale_stock;
    document.getElementById("prix_total").textContent = prix_total;
}
calculerIndicateurs()


async function Coordonneesville(ville) {
    const reponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&format=json&countryCode=MA`);
    if (!reponse.ok) {
        throw new Error("probléme de requéte de ville ")
    }
    const data = await reponse.json();
    console.log(data)
    return data.results;
}


async function meteo(latitude, longitude) {
    const reponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,wind_speed_10m,relative_humidity_2m`);
    if (!reponse.ok) {
        throw new Error("probléme de requéte de meteo data ")
    }
    const data = await reponse.json();
    return data.current
}


function reinitialiserMeteoDetail(){
    temperature.textContent = `--°C`;
    nomville.textContent = "--";
    vent.textContent = `--Km/h`;
    pluie.textContent = `--mm`;
    humidite.textContent = `--%`;
    message_conseil.textContent = "--";
}

async function meteodetaille(ville) {
    ville = ville.trim();
    if(ville == ""){
        erreur.classList.remove("hidden");
        erreur.textContent = "Entrez une ville"
        reinitialiserMeteoDetail()
        return;
    }
    loading.classList.remove("hidden");
    try{
        let localisationVille = await Coordonneesville(ville);
        if(!localisationVille){
            erreur.classList.remove("hidden");
            erreur.textContent = "ville introuvable"
            reinitialiserMeteoDetail()
            return;
        }
        erreur.classList.add("hidden");
        localisationVille = localisationVille[0]
        const temps = await meteo(localisationVille.latitude, localisationVille.longitude);
        
        temperature.textContent = `${temps.temperature_2m}°C`;
        nomville.textContent = ville;
        vent.textContent = `${temps.wind_speed_10m}Km/h`;
        pluie.textContent = `${temps.precipitation}mm`;
        humidite.textContent = `${temps.relative_humidity_2m}%`;

        message_conseil.textContent = genererConseil(temps);

    }catch(error) {
        console.log(error)
        erreur.classList.remove("hidden");
        erreur.textContent = "impossible de récupérer la méteo !"
        reinitialiserMeteoDetail()
    } finally {
        loading.classList.add("hidden");
    }






}
meteodetaille("safi")

function genererConseil(meteo) {
    if (meteo.precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage extérieur.";
    }

    if (meteo.temperature_2m >= 30) {
        return "Forte chaleur : surveiller l'hydratation des plantes.";
    }

    if (meteo.relative_humidity_2m < 30) {
        return "Air sec : surveiller l'humidité des plantes.";
    }

    return "Conditions météo normales : maintenir l'entretien habituel.";
}

btn_rechercher.addEventListener("click", (e) => {
    e.preventDefault();
    meteodetaille(input_ville.value.trim().toLowerCase());
});