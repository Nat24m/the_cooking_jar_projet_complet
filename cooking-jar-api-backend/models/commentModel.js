const mongoose = require("mongoose");

const commentSchema = mongoose.Schema({
    text: {
        type: String,
        trim: true,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    recipe: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Recipe",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);
