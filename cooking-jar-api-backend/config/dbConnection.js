// Import de Mongoose
const mongoose = require("mongoose")

// On essaie de se connecter à mongodb
// On retourne une erreur si ça échoue (affichee dans le terminal webstorm)
const connectDB = async () => {
    try{
        await mongoose.connect(process.env.DATABASE_URI)
    } catch (err) {
        console.log(err)
    }
}

// On exporte la fonction qu'on vient de créer
module.exports = connectDB