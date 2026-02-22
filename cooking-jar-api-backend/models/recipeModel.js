const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: true
    },
    description: {
        type: String,
        trim: true
    },
    ingredients: [{
        name: {
            type: String,
            required: true
        },
        quantity: {
            type: String
        }
    }],
    instructions: {
        type: String,
        required: true
    },
    prepTime: {
        type: Number, // en minutes
        required: true
    },
    cookTime: {
        type: Number, // en minutes
        required: true
    },
    servings: {
        type: Number,
        required: true,
        default: 1
    },
    difficulty: {
        type: String,
        enum: ["facile", "moyen", "difficile"],
        default: "moyen"
    },
    category: {
        type: String,
        trim: true
    },
    imageUrl: {
        type: String
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);