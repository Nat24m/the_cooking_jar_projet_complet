// Import des librairies et fichiers
const jwt = require("jsonwebtoken")
const handler = require("express-async-handler")
const User = require("../models/userModel")

// Middleware pour protéger les routes qui nécessitent une authentification
const protect = handler(async (req, res, next) => {
    let token

    // Récupérer le token depuis le cookie
    token = req.cookies.jwt

    if (token) {
        try {
            // Vérifier et décoder le token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // Récupérer l'utilisateur depuis la BDD (sans le mot de passe)
            req.user = await User.findById(decoded.userId).select("-password")

            next()
        } catch (error) {
            res.status(401)
            throw new Error("Non autorisé, token invalide")
        }
    } else {
        res.status(401)
        throw new Error("Non autorisé, pas de token")
    }
})

module.exports = { protect }