let plantes = [];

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
const bouton_fermer = document.getElementById("outon_fermer");
const dialog_ajout = document.getElementById("dialog_ajouter");
bouton_ouvrir.addEventListener("click", () => {
    dialog_ajout.showModal();
})

// bouton_fermer.addEventListener("click", () => {
//     dialog_ajout.closest();
// })


function supprimer(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if (confirmation) {
        plantes = plantes.filter((plante) => plante.id !== id)
        filtragesplantes()
    }

}


const input_rechercher = document.getElementById("input_rechercher");
const select_filtrage = document.getElementById("select_filtrage");
const select_trierplantes = document.getElementById("trierplantes");


function trierPlantes(copie_plantes) {
    const trier_plantes = select_trierplantes.value;
    if (trier_plantes === "AZ") {
        copie_plantes.sort((a, b) => a.name.localeCompare(b.name, "fr"))
    }
    else if (trier_plantes === "ZA") {
        copie_plantes.sort((a, b) => b.name.localeCompare(a.name, "fr"));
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
            filter_Categorie = true ;

        } else {
            filter_Categorie = plante.category === select_filtrage.value;
        }
        return rechercher && filter_Categorie;  

    })
    trierPlantes(plantesfiltrer);
}

input_rechercher.addEventListener("input", ()=>{
    filtragesplantes()
})


select_filtrage.addEventListener("change", () => {
    filtragesplantes()
})

select_trierplantes.addEventListener("change", () => {
    filtragesplantes()
})

