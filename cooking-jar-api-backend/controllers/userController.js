// Import des librairies et fichiers
const handler = require("express-async-handler")
const User = require("../models/userModel")
const {generateToken} = require("../utils/generateToken")



// @desc Créer un utilisateur dans la BDD
// @route POST / api/user/register
// @access public
const register = handler(async (req, res) => {
    // On récupère les infos du frontend (formulaire d'inscription)
    const {username, email, password} = req.body

    // On check si les infos "required" sont présentes et remplies
    if (!email || !password || !username || email === "" || password === "" || username === "") {
        res.status(400)
        throw new Error("Merci de remplir les champs obligatoires.")
    }

    // On vérifie s'il existe déjà un utilisateur avec le même email
    const userWithSameEmail = await User.findOne({ email })
    if (userWithSameEmail) {
        res.status(400)
        throw new Error("Un utilisateur avec cette adresse email existe déjà.")
    }

    // On vérifie s'il existe déjà un utilisateur avec le même username
    const userWithSameUsername = await User.findOne({ username })
    if (userWithSameUsername) {
        res.status(400)
        throw new Error("Ce nom d'utilisateur est déjà pris.")
    }

    // Ici on a tout vérifié
    // On enregistre l'utilisateur
    const user = await User.create({
        username,
        email,
        password,
    })

    if (user) {
        generateToken(res, user._id)
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
        })

    } else {
        res.status(400)
        throw new Error("Une erreur est survenue !")
    }

})


// @desc login utilisateur avec Token
// @route POST / api/user/login
// @access public
const login = handler(async(req, res) => {
    const {username, password} = req.body // choisir les infos que l'on demande pour le login (password, username et/ou mail)

    // On cherche l'utilisateur par son username
    const user = await User.findOne({ username })
    if (user && await user.matchPassword(password)) { // matchPassword provient du modele user
        generateToken(res, user._id)
        res.status(200).json({
            _id: user._id,
            username: user.username,
            email: user.email,
        })
    } else {
        res.status(400).json({message: "Le nom d'utilisateur ou le mot de passe ne correspond pas"})
    }

})


// @desc logout utilisateur
// @route POST / api/user/logout
// @access private
const logout = handler(async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    })
    res.status(200).json({message: "utilisateur déconnecté avec succès."})
})


// @desc Mettre à jour un utilisateur dans la BDD
// @route PUT / api/user/profile
// @access private
const updateProfile = handler(async (req, res) => {
    // On vérifie si le profil existe (l'id vient du token JWT, pas du body)
    const user = await User.findById(req.user._id)

    if (!user) {
        res.status(400)
        throw new Error("L'utilisateur n'existe pas")
    }

    // Ici on a un utilisateur qui existe
    // On peut le mettre à jour
    user.email = req.body.email ? req.body.email : user.email
    user.username = req.body.username ? req.body.username : user.username

    if (req.body.password) { // Ecrit un "if" classique
        user.password = req.body.password
    }

    // Ici on a toutes les données qui doivent être modifiées
    // On peut donc enregistrer les modifications
    const updatedUser = await user.save()

    res.status(200).json({
        _id: updatedUser._id,
        email: updatedUser.email,
        username: updatedUser.username,
    })
})


// @desc Récupérer le profil d'un utilisateur dans la BDD
// @route GET / api/user/profile/:id
// @access private
const getProfile = handler(async(req, res) => {
    // On vérifie si l'utilisateur existe
    const user = await User.findById(req.params.id)
    if (user) {
        // Ici j'ai un utilisateur à retourner au frontend
        res.status(200).json({
            _id: user._id,
            email: user.email,
            username: user.username
        })
    } else {
        // Ici l'utilisateur n'existe pas
        res.status(400)
        throw new Error ("L'utilisateur n'existe pas")
    }
})


// @desc Récupérer toutes les recettes favorites de l'utilisateur connecté
// @route GET / api/user/favorites
// @access private
const getFavorites = handler(async (req, res) => {
    // Récupérer l'utilisateur connecté et "peupler" ses recettes favorites
    const user = await User.findById(req.user._id).populate({
        path: 'favoriteRecipes',
        populate: { path: 'author', select: 'username' }
    })

    if (!user) {
        res.status(404)
        throw new Error("Utilisateur introuvable.")
    }

    // Retourner le tableau de recettes favorites (avec tous les détails)
    res.status(200).json({
        message: "Favoris récupérés avec succès.",
        favorites: user.favoriteRecipes
    })
})


module.exports = {
    login,
    logout,
    register,
    updateProfile,
    getProfile,
    getFavorites
}
