const mongoose = require("mongoose");
const { EJSON } = require("bson");
const fs = require("fs");
const User = require("./models/userModel");
const Recipe = require("./models/recipeModel");
const Comment = require("./models/commentModel");
require("dotenv").config();

const usersData = EJSON.parse(fs.readFileSync("./data/cooking-jar.users.json", "utf-8"));
const recipesData = EJSON.parse(fs.readFileSync("./data/cooking-jar.recipes.json", "utf-8"));
const commentsData = EJSON.parse(fs.readFileSync("./data/cooking-jar.comments.json", "utf-8"));

const seed = async () => {
    await mongoose.connect(process.env.DATABASE_URI);
    console.log("Connecté à MongoDB");

    await User.deleteMany();
    await Recipe.deleteMany();
    await Comment.deleteMany();
    console.log("Collections vidées");

    await User.insertMany(usersData);
    console.log("Utilisateurs insérés");

    await Recipe.insertMany(recipesData);
    console.log("Recettes insérées");

    await Comment.insertMany(commentsData);
    console.log("Commentaires insérés");

    console.log("Base de données peuplée avec succès !");
    await mongoose.disconnect();
};

seed().catch((err) => {
    console.error("Erreur lors du seed :", err);
    mongoose.disconnect();
});