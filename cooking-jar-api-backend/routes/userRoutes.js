const express = require("express")
const router = express.Router()
const userController = require("../controllers/userController")
const { protect } = require("../middleware/authMiddleware")

// @route route user (POST)
// @desc Route pour créér un utilisateur (inscription sur le frontend)
// @access Public
router.route("/register").post(userController.register)

// @route route user (POST) / api / user / login
// @desc Route pour connecter un utilisateur (page login sur le frontend)
// @access Public
router.route("/login").post(userController.login)


// @route route user (POST) / api / user / logout
// @desc Route pour déconnecter un utilisateur (bouton logout sur le frontend)
// @access Privé
router.route("/logout").post(protect, userController.logout)

// @route route user (GET) / api / user / profile/:id
// @desc Route pour récupérer les infos d'un utilisateur (onglet profile sur le frontend)
// @access Privé
router.route("/profile/:id").get(protect, userController.getProfile)

// @route route user (PUT) / api / user / profile:_id
// @desc Route pour modifier les infos d'un utilisateur (onglet profile sur le frontend)
// @access Privé
router.route("/profile").put(protect, userController.updateProfile)


// @route route user (GET) / api / user / favorites
// @desc Route pour récupérer toutes les recettes likées par l'utilisateur connecté (page favoris)
// @access Privé
router.route("/favorites").get(protect, userController.getFavorites)


module.exports = router





