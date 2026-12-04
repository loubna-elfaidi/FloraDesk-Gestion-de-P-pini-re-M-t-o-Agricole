# 🌿 FloraDesk — Gestion de Pépinière & Météo Agricole

Application web **front-end responsive** en **JavaScript Vanilla** pour gérer l'inventaire d'une pépinière et consulter la météo de la ferme selon la ville choisie.

Projet réalisé dans le cadre de la formation **YouCode** (Brief projet : *FloraDesk — Gestion de Pépinière & Météo Agricole*).

🔗 **Démo en ligne** : [FloraDesk sur GitHub Pages](https://loubna-elfaidi.github.io/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole/)

---

## 📖 Description du projet

La pépinière FloraDesk, spécialisée dans les plantes ornementales, aromatiques et fruitières, suivait son stock sur papier : erreurs de comptage, ruptures imprévues et difficulté à adapter l'arrosage au climat.

FloraDesk digitalise cette gestion. L'équipe peut :

- consulter l'inventaire chargé depuis un fichier JSON local ;
- ajouter, modifier et supprimer des plantes, avec alerte visuelle en cas de stock critique ;
- suivre des indicateurs clés (références, unités, valeur du stock) ;
- consulter la météo en temps réel d'une ville et recevoir un conseil d'entretien ;
- retrouver rapidement une plante grâce à la recherche, au filtre et au tri.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)
- Nombre de **références** en stock (`filter`)
- **Quantité globale** d'unités en stock (`reduce`)
- **Valeur financière** totale de l'inventaire en DH (`reduce`)
- Mise à jour automatique après chaque ajout, modification ou suppression

### 🌦️ Météo de la ferme (API Open-Meteo)
- Recherche d'une ville (ex. Rabat, Safi, Agadir, Marrakech…)
- Affichage de la **température**, du **vent**, des **précipitations** et de l'**humidité**
- **Conseil d'entretien** automatique (risque de pluie, forte chaleur, air sec, conditions normales)
- Gestion des états : **loader** pendant la requête, **message d'erreur** si la ville est introuvable ou si le réseau échoue (`try / catch`)

### 🪴 Gestion de l'inventaire (CRUD)
- Chargement initial depuis `data/plants.json` (`fetch` + `async / await`)
- **Ajout** via un formulaire dans une fenêtre modale (`<dialog>`)
- **Modification** : le formulaire est pré-rempli et la grille est mise à jour immédiatement
- **Suppression** avec demande de confirmation
- Badge visuel d'alerte sur les cartes à **stock critique**
- Affichage en **grille de cartes responsive**, sans rechargement de page

### ✅ Validation des formulaires (Regex)
| Champ | Règle |
|---|---|
| Nom commun / scientifique | Lettres et espaces uniquement |
| Catégorie / Exposition / Arrosage | Choix obligatoire |
| Quantité | Nombre entier positif |
| Prix unitaire | Nombre positif (ex. `45` ou `45,50`) |
| Image | Vide (optionnelle) ou URL `http(s)://…` |

Les messages d'erreur s'affichent sous chaque champ concerné.

### 🔍 Recherche, filtre et tri
- Recherche textuelle dynamique par nom
- Filtre par catégorie : *Plante d'intérieur, Aromatique, Arbre fruitier, Succulente*
- Tri : nom (A-Z / Z-A), prix (croissant / décroissant), quantité croissante
- Bouton **Réinitialiser**
- **Empty state** lorsqu'aucune plante ne correspond

---

## 🛠️ Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5** | Structure sémantique (`header`, `main`, `section`, `article`, `footer`, `dialog`) |
| **Tailwind CSS** (CDN) | Mise en page et design responsive (Flexbox + Grid) |
| **JavaScript ES6+ (Vanilla)** | Logique, DOM, CRUD, `map / filter / reduce / find / sort` |
| **Fetch API** (`async / await`) | Chargement du JSON et appels à l'API météo |
| **Open-Meteo** (Forecast + Geocoding) | Météo en temps réel, sans clé API |
| **Font Awesome** | Icônes |
| **Google Fonts** | Polices *Inter* et *Playfair Display* |
| **Git / GitHub** | Versioning avec commits conventionnels |
| **GitHub Pages** | Déploiement |

---

## 📁 Structure du projet

```
FloraDesk/
├── assets/
│   └── images/
│       └── image.png        # Captures / images du projet
├── data/
│   └── plants.json          # Données initiales des plantes
├── .gitignore
├── index.html               # Structure de la page
├── script.js                # Logique JavaScript (données, API, rendu DOM)
├── tailwind.config.js       # Configuration Tailwind
└── README.md
```

---

## 🖼️ Captures d'écran
0
![Aperçu FloraDesk - Desktop](assets/images/image.png)

---

## 🚀 Instructions de lancement

### Prérequis
- Un navigateur moderne (Chrome, Firefox, Edge…)
- **VS Code** avec l'extension **Live Server** (recommandé)
- Une connexion Internet (Tailwind CDN, polices, icônes et API météo)

### Installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/loubna-elfaidi/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole.git
   ```

2. **Ouvrir le dossier**
   ```bash
   cd FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole
   code .
   ```

3. **Lancer le projet avec Live Server**
   Clic droit sur `index.html` → **Open with Live Server**.

> ⚠️ Ne pas ouvrir `index.html` directement avec un double-clic : le chargement de `plants.json` (`fetch`) et l'import du script en module nécessitent un **serveur local**.

---

## 🧪 Scénario de test

1. **Responsive** : vérifier l'affichage à 375px, 768px et 1440px.
2. **Validation Regex** : nom vide, prix négatif (`-20`) ou quantité invalide (`abc`) → soumission bloquée avec message d'erreur.
3. **CRUD** : ajouter une plante, modifier un stock, supprimer (annulation puis confirmation) → grille et KPIs mis à jour.
4. **Météo** : changer de ville → loader puis nouvelles données ; mode *Offline* dans DevTools → message d'erreur clair.
5. **Recherche / Filtre / Tri** : terme inexistant (`xyz123`) → empty state ; filtre catégorie + tri par prix décroissant.

---

## 🌐 API utilisées

- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) : météo actuelle à partir de coordonnées
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) : conversion d'un nom de ville en latitude / longitude

---

## 🗂️ Gestion de projet

- **Workflow Git** : commits conventionnels (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`)
- **Suivi Agile** : user stories US-01 à US-08 suivies sur Jira / GitHub Projects
  🔗 Lien du tableau : *(à ajouter)*

---

## 🔮 Améliorations possibles

- Sauvegarde de l'inventaire et de la dernière ville dans `localStorage`
- Suivi d'arrosage par dates
- Module de vente rapide avec chiffre d'affaires
- Export CSV de l'inventaire

---

## 👩‍💻 Auteur

**Loubna El Faidi** — Apprenante YouCode (2026-2027)