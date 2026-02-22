const allowedOrigins = require("./allowedOrigins")

// Options "cors" qui autorisent ou non les sites à se connecter ou non à notre serveur
const corsOptions = {
    origin : (origin, callback) => {
        if(allowedOrigins.indexOf(origin) !== -1 || !origin){ // !origin  = application windows ou local dans la machine
            callback(null, true)
        } else {
            callback(new Error ("Non autorisé par CORS"))
        }
    },
    credentials: true,
    optionsSuccessStatus: 200

}

module.exports = corsOptions