// On importe les librairies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/dbConnection");
const corsOption = require("./config/corsOptions");
require("dotenv").config();

// Variables de configuration
const app = express();
const PORT = process.env.PORT || 8000;

// Connexion à la base de données
connectDB();

// Configuration du serveur
app.use(cors(corsOption));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // Pour lire les cookies JWT

// Servir les images uploadées
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Déclaration des routes

// Routes utilisées pour les users
app.use("/api/user", require("./routes/userRoutes"));

// Routes utilisées pour les recettes
app.use("/api/recipes", require("./routes/recipesRoutes"));

// Ici on essaie de se connecter à la base de données de Mongo
mongoose.connection.once("open", () => {
    console.log("Connecté à MongoDB");
    app.listen(PORT, () => {
        console.log(`Serveur lancé sur le port ${PORT}`);

    });
});

mongoose.connection.on("error", (err) => {
    console.log(`erreur de connexion Mongo: ${err}`);
});
