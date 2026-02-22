# The Cooking Jar

The Cooking jar est une application qui permet la consultation et le partage de recettes. Les utilisateurs peuvent aussi interagir en laissant des commentaires. Elle est développée avec React, Node.js/Express et MongoDB.

---

## Prérequis

Avant de commencer, assure-toi d'avoir installé :
- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- [MongoDB](https://www.mongodb.com/) en local **ou** un compte [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Git](https://git-scm.com/)

---

---

## Installation et lancement

### 1. Cloner le repository
```bash
git clone https://github.com/ton-username/cooking-jar.git
cd cooking-jar
```

### 2. Configurer le backend
```bash
cd backend
npm install
```

Copie le fichier d'exemple et remplis les variables :
```bash
cp .env.example .env
```

Contenu du `.env` à remplir :
```
DATABASE_URI=mongodb://localhost:27017/cooking-jar
JWT_SECRET=une_chaine_secrete_de_ton_choix
PORT=5000
```

### 3. Peupler la base de données 

Les données que j'ai créées pour le contenu du site se trouvent dans le fichier seed.js qui est dans le backend.
```bash
node seed.js
```

### 4. Lancer le backend
```bash
npm run dev
```
> Le serveur tourne sur http://localhost:5000

### 5. Configurer et lancer le frontend
```bash
cd ../frontend
npm install
npm run dev
```
> L'application est disponible sur http://localhost:5173

---

## Comptes de test

Si tu as lancé le script `seed.js`, tu peux te connecter avec les comptes déjà existants ci-dessous:

| Pseudo         | Email                  | Mot de passe |
|----------------|------------------------|--------------|
| banana25       | banana.fruit@gmail.com | 789          |
| pizzagogo56    | pizza.gogo@gmail.com   | 543          |
| jusdefruits101 | jus.fruits@gmail.com   | 201          |

---

## Fonctionnalités

- Inscription et connexion (authentification JWT)
- Consulter les recettes sans compte
- Publier, modifier et supprimer ses propres recettes
- Ajouter des ingrédients et des étapes dynamiquement
- Commenter les recettes
- Ajouter les recettes en favoris
- Rechercher des recettes dans une barre de recherche
- Supprimer ses propres commentaires

---

## Technologies utilisées

**Frontend** — React, Tailwind CSS, Material Tailwind, Zustand
**Backend** — Node.js, Express, MongoDB, Mongoose, JWT
**Outils** — Vite, GitHub, WebStorm
