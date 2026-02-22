// Imports des librairies
const jwt = require("jsonwebtoken")

// Fonction pour générer un token de sécurité et le mettre dans un cookie qui sera envoyé au frontend
const generateToken = (res, userId) => {
    // Générer le token json web token
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {
        expiresIn: "30d"
    })

    // On créé le cookie pour le frontend
    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development", // pour utiliser un httpCookie en mode dev
        sameSite: "strict",
        maxAge: 30*24*60*60*1000, // 30 jours
    })
}

module.exports = {
    generateToken
}