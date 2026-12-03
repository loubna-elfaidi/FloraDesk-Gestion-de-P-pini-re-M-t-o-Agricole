let plantes = [];

let idmodification = null;

async function chargerdata() {
    try {
        const reponse = await fetch("./data/plants.json")
        const data = await reponse.json();

        // console.log(data);


        plantes = data.plants

        // console.log(plantes);


    } catch (erreur) {
        console.error("Erreur :", erreur);
    }
}
await chargerdata()


const section_cartes = document.getElementById("section_cartes")
function afficherCartes(data) {
    section_cartes.innerHTML = "";

    data.forEach((plante) => {
        const carte = document.createElement("article")
        carte.className = "bg-white rounded-2xl p-3 flex flex-col gap-3";

        const img = document.createElement("img");
        img.src = plante.image;
        img.alt = plante.name;
        img.className = "h-[140px] w-full rounded-xl";

        const nom = document.createElement("h3");
        nom.className = "font-semibold";
        nom.textContent = plante.name;

        const categorie = document.createElement("p");
        categorie.className = "text-xs text-gray-600";
        categorie.textContent = plante.category;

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


const bouton_ouvrir = document.getElementById("bouton_ouvrir");
const bouton_fermer = document.getElementById("bouton_fermer");
const dialog_ajout = document.getElementById("dialog_ajouter");
bouton_ouvrir.addEventListener("click", () => {
    dialog_ajout.showModal();
})

bouton_fermer.addEventListener("click", () => {
    document.getElementById("nom").disabled = false;
    document.getElementById("nom-scientifique").disabled = false;
    document.getElementById("exposition").disabled = false;
    document.getElementById("quantité").disabled = false;
    document.getElementById("image").disabled = false;
    dialog_ajout.close();
    idmodification = null;


})


function supprimer(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if (confirmation) {
        plantes = plantes.filter((plante) => plante.id !== id)
        filtragesplantes()
        calculerIndicateurs()
    }

}


const input_rechercher = document.getElementById("input_rechercher");
const select_filtrage = document.getElementById("select_filtrage");
const select_trierplantes = document.getElementById("trierplantes");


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

input_rechercher.addEventListener("input", () => {
    filtragesplantes()
})


select_filtrage.addEventListener("change", () => {
    filtragesplantes()
})

select_trierplantes.addEventListener("change", () => {
    filtragesplantes()
})


const btn_ajouter = document.getElementById("bouton_ajouter");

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

btn_ajouter.addEventListener("click", (e) => {
    e.preventDefault();
    if(validationAjouter() === false){
        return
    }
    if (idmodification === null) {
        ajouterplante();
    } else {
        modifiercarte(idmodification)
    }
    calculerIndicateurs()
    afficherCartes(plantes)
})

function calculerIndicateurs() {
    const nombre_références = plantes.length;

    const globale_stock = plantes.reduce((total, plante) => total + plante.quantity, 0);

    const prix_total = plantes.reduce((total, plante) => total + plante.price * plante.quantity, 0);

    document.getElementById("nombre_référence").textContent = nombre_références;
    document.getElementById("global_stock").textContent = globale_stock;
    document.getElementById("prix_total").textContent = prix_total;
}
calculerIndicateurs()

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
    document.getElementById("quantité").disabled = true;
    document.getElementById("image").disabled = true;



    dialog_ajout.showModal();

}

function modifiercarte(id) {
    const plante = plantes.find((p) => p.id === id)
    plante.category = document.getElementById("categorie").value;
    plante.watering = document.getElementById("arrosage").value;
    plante.price = document.getElementById("prix").value;

    document.getElementById("nom").disabled = false;
    document.getElementById("nom-scientifique").disabled = false;
    document.getElementById("exposition").disabled = false;
    document.getElementById("quantité").disabled = false;
    document.getElementById("image").disabled = false;


    idmodification = null;
    dialog_ajout.close()

}


const regexNom = /^[A-Za-zÀ-ÿ ]+$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+([.,]\d+)?$/;
const regexImage = /^$|^https?:\/\/\S+$/;

function validationAjouter() {
    let valide = true ;
    const nom = document.getElementById("nom").value
    if (regexNom.test(nom) === false) {
        document.getElementById("nom-error").textContent = "Entrer les lettres seulement";
        valide = false 
    } else {
        document.getElementById("nom-error").textContent = "";
    }

    const categorie = document.getElementById("categorie").value;
    if (categorie === "") {
        document.getElementById("categorie-error").textContent = "Choisissez une catégorie";
        valide = false 
    } else {
        document.getElementById("categorie-error").textContent = "";
    }

    const exposition = document.getElementById("exposition").value
    if (exposition === "") {
        document.getElementById("exposition-error").textContent = "Choisissez une exposition";
        valide = false 
    } else {
        document.getElementById("exposition-error").textContent = "";
    }

    const quantite = document.getElementById("quantité").value;
    if (regexQuantite.test(quantite) === false) {
        document.getElementById("quantite-error").textContent = "Nombre entier positif seulement";
        valide = false 
    } else {
        document.getElementById("quantite-error").textContent = "";
    }

    const prix = document.getElementById("prix").value.trim();

    if (regexPrix.test(prix) === false) {
        document.getElementById("prix-error").textContent = "Prix invalide (ex : 45 ou 45,50)";
        valide = false 
    } else {
        document.getElementById("prix-error").textContent = "";
    }

    const image = document.getElementById("image").value.trim();

    if (regexImage.test(image) === false) {
        document.getElementById("image-error").textContent = "Entrez un lien valide (https://...)";
        valide = false 
    } else {
        document.getElementById("image-error").textContent = "";
    }
    return valide 

}



