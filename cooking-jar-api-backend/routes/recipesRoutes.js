// routes/recipeRoutes.js
const express = require("express")
const router = express.Router()
const recipeController = require("../controllers/recipeController")
const { protect } = require("../middleware/authMiddleware")
const upload = require("../middleware/upload")


// ROUTES CRUD RECETTES


// @route GET|POST / api / recipes
// @desc Récupérer toutes les recettes / Créer une nouvelle recette
// @access GET: Public | POST: Privé
router.route("/")
    .get(recipeController.getRecipes)
    .post(protect, upload.single("image"), recipeController.createRecipe)


// @route GET / api / recipes/search
// @desc Rechercher des recettes (query params: q, category, difficulty)
// @access Public
router.route("/search")
    .get(recipeController.searchRecipes)


// @route GET / api / recipes/user/:userId
// @desc Récupérer toutes les recettes d'un utilisateur (page profil)
// @access Public
router.route("/user/:userId")
    .get(recipeController.getRecipesByUser)


// @route GET|PUT|DELETE / api / recipes/:id
// @desc Récupérer / Modifier / Supprimer une recette par son id
// @access GET: Public | PUT|DELETE: Privé
router.route("/:id")
    .get(recipeController.getRecipeById)
    .put(protect, recipeController.updateRecipe)
    .delete(protect, recipeController.deleteRecipe)



// ROUTES FAVORIS


// @route POST / api / recipes/:id/favorite
// @desc Ajouter une recette aux favoris
// @access Privé
router.route("/:id/favorite")
    .post(protect, recipeController.addToFavorites)


// @route POST / api / recipes/:id/unfavorite
// @desc Retirer une recette des favoris
// @access Privé
router.route("/:id/unfavorite")
    .post(protect, recipeController.removeFromFavorites)



// ROUTES COMMENTAIRES


// @route GET|POST / api / recipes/:id/comments
// @desc Récupérer tous les commentaires / Ajouter un commentaire sur une recette
// @access GET: Public | POST: Privé
router.route("/:id/comments")
    .get(recipeController.getComments)
    .post(protect, recipeController.addComment)


// @route DELETE / api / recipes/:id/comments/:commentId
// @desc Supprimer un commentaire
// @access Privé (seulement l'auteur du commentaire)
router.route("/:id/comments/:commentId")
    .delete(protect, recipeController.deleteComment)


module.exports = router