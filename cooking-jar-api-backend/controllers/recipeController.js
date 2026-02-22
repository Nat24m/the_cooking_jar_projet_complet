// Import des librairies et fichiers
const handler = require("express-async-handler")
const Recipe = require("../models/recipeModel")
const Comment = require("../models/commentModel")
const User = require("../models/userModel")

// @desc Créer une recette dans la BDD
// @route POST /api/recipes
// @access private ( seulement utilisateur connecté)
const createRecipe = handler(async (req, res) => {
    const {
        name,
        title,
        description,
        servings,
        ingredients,
        categories,
        category,
        instructions,
        prepTime,
        cookTime,
        difficulty,
        imageUrl
    } = req.body

    // Parser les champs JSON envoyés via FormData
    const parsedIngredients = typeof ingredients === "string" ? JSON.parse(ingredients) : ingredients
    const parsedCategories = typeof categories === "string" ? JSON.parse(categories) : categories

    const recipeTitle = title || name

    // Si un fichier image a été uploadé, construire l'URL
    const recipeImageUrl = req.file ? `/uploads/${req.file.filename}` : imageUrl

    const recipeCategory = category || (parsedCategories && parsedCategories.length > 0 ? parsedCategories[0] : undefined)

    // Vérifier les champs obligatoires
    if (!recipeTitle || !servings || !parsedIngredients || parsedIngredients.length === 0 || !instructions || !prepTime || !cookTime) {
        res.status(400)
        throw new Error("Merci de renseigner tous les champs obligatoires: titre, nombre de personnes, ingrédients, instructions, temps de préparation et temps de cuisson.")
    }

    // Vérifier que l'utilisateur est connecté
    if (!req.user || !req.user._id) {
        res.status(401)
        throw new Error("Utilisateur non authentifié.")
    }

    // Création de la recette
    const recipe = await Recipe.create({
        title: recipeTitle,
        description,
        servings,
        ingredients: parsedIngredients,
        category: recipeCategory,
        instructions,
        prepTime,
        cookTime,
        difficulty,
        imageUrl: recipeImageUrl,
        author: req.user._id
    })

    if (recipe) {
        res.status(201).json(recipe)
    } else {
        res.status(400)
        throw new Error("Impossible de créer la recette.")
    }
})


// @desc Rechercher des recettes par mot-clé, catégorie et/ou difficulté
// @route GET /api/recipes/search?q=...&category=...&difficulty=...
// @access public
const searchRecipes = handler(async (req, res) => {
    const { q, category, difficulty } = req.query
    const filter = {}

    const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

    // Recherche texte sur le titre et la description
    if (q) {
        const regex = new RegExp(escapeRegex(q), "i")
        filter.$or = [
            { title: regex },
            { description: regex }
        ]
    }

    if (category) {
        filter.category = new RegExp(escapeRegex(category), "i")
    }

    if (difficulty) {
        filter.difficulty = difficulty.toLowerCase()
    }

    const recipes = await Recipe.find(filter)
    res.status(200).json(recipes)
})


// @desc Récupérer toutes les recettes
// @route GET /api/recipes
// @access public
const getRecipes = handler(async (req, res) => {
    const recipes = await Recipe.find().populate("author", "username")
    res.status(200).json(recipes)
})


// @desc Récupérer une recette par son ID
// @route GET /api/recipes/:id
// @access public
const getRecipeById = handler(async (req, res) => {
    const recipe = await Recipe.findById(req.params.id).populate("author", "username")

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    res.status(200).json(recipe)
})


// @desc Mettre à jour une recette
// @route PUT /api/recipes/:id
// @access private (idéalement seulement le créateur)
const updateRecipe = handler(async (req, res) => {
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    // Vérifier que l'utilisateur connecté est bien le créateur
    if (recipe.author.toString() !== req.user._id.toString()) {
        res.status(403)
        throw new Error("Non autorisé à modifier cette recette.")
    }

    // Mise à jour des champs
    recipe.title = req.body.title || req.body.name || recipe.title
    recipe.description = req.body.description || recipe.description
    recipe.servings = req.body.servings || recipe.servings
    recipe.ingredients = req.body.ingredients || recipe.ingredients
    recipe.category = req.body.category || (req.body.categories && req.body.categories.length > 0 ? req.body.categories[0] : recipe.category)
    recipe.instructions = req.body.instructions || recipe.instructions
    recipe.prepTime = req.body.prepTime || recipe.prepTime
    recipe.cookTime = req.body.cookTime || recipe.cookTime
    recipe.difficulty = req.body.difficulty || recipe.difficulty
    recipe.imageUrl = req.body.imageUrl || recipe.imageUrl

    const updatedRecipe = await recipe.save()
    res.status(200).json(updatedRecipe)
})


// @desc Supprimer une recette
// @route DELETE /api/recipes/:id
// @access private
const deleteRecipe = handler(async (req, res) => {
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    // Vérifier que l'utilisateur est bien le propriétaire :
     if (recipe.author.toString() !== req.user._id.toString()) {
        res.status(401)
         throw new Error("Non autorisé à supprimer cette recette.")
    }

    await recipe.deleteOne()

    res.status(200).json({ message: "Recette supprimée avec succès." })
})


// @desc Ajouter une recette aux favoris
// @route POST /api/recipes/:id/favorite
// @access private
const addToFavorites = handler(async (req, res) => {
    // Vérifier que la recette existe
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    // Récupérer l'utilisateur connecté
    const user = await User.findById(req.user._id)

    // Vérifier si la recette est déjà dans les favoris
    const alreadyFavorite = user.favoriteRecipes.includes(req.params.id)

    if (alreadyFavorite) {
        res.status(400)
        throw new Error("Cette recette est déjà dans vos favoris.")
    }

    // Ajouter la recette aux favoris
    user.favoriteRecipes.push(req.params.id)
    await user.save()

    res.status(200).json({
        message: "Recette ajoutée aux favoris.",
        favoriteRecipes: user.favoriteRecipes
    })
})


// @desc Retirer une recette des favoris
// @route POST /api/recipes/:id/unfavorite
// @access private
const removeFromFavorites = handler(async (req, res) => {
    // Vérifier que la recette existe
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    // Récupérer l'utilisateur connecté
    const user = await User.findById(req.user._id)

    // Vérifier si la recette est bien dans les favoris
    const isFavorite = user.favoriteRecipes.includes(req.params.id)

    if (!isFavorite) {
        res.status(400)
        throw new Error("Cette recette n'est pas dans vos favoris.")
    }

    // Retirer la recette des favoris
    user.favoriteRecipes = user.favoriteRecipes.filter(
        recipeId => recipeId.toString() !== req.params.id
    )
    await user.save()

    res.status(200).json({
        message: "Recette retirée des favoris.",
        favoriteRecipes: user.favoriteRecipes
    })
})


// @desc Récupérer toutes les recettes d'un utilisateur
// @route GET /api/recipes/user/:userId
// @access public
const getRecipesByUser = handler(async (req, res) => {
    const recipes = await Recipe.find({ author: req.params.userId }).populate("author", "username")

    res.status(200).json(recipes)
})


// @desc Récupérer tous les commentaires d'une recette
// @route GET /api/recipes/:id/comments
// @access public
const getComments = handler(async (req, res) => {
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    const comments = await Comment.find({ recipe: req.params.id })
        .populate("user", "username")
        .sort({ createdAt: -1 })

    res.status(200).json(comments)
})


// @desc Ajouter un commentaire sur une recette
// @route POST /api/recipes/:id/comments
// @access private
const addComment = handler(async (req, res) => {
    const { text } = req.body

    if (!text || !text.trim()) {
        res.status(400)
        throw new Error("Le commentaire ne peut pas être vide.")
    }

    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
        res.status(404)
        throw new Error("Recette introuvable.")
    }

    const comment = await Comment.create({
        text: text.trim(),
        user: req.user._id,
        recipe: req.params.id
    })

    // Populate le user pour renvoyer le username au frontend
    const populatedComment = await comment.populate("user", "username")

    res.status(201).json(populatedComment)
})


// @desc Supprimer un commentaire
// @route DELETE /api/recipes/:id/comments/:commentId
// @access private (seulement l'auteur du commentaire)
const deleteComment = handler(async (req, res) => {
    const comment = await Comment.findById(req.params.commentId)

    if (!comment) {
        res.status(404)
        throw new Error("Commentaire introuvable.")
    }

    // Vérifier que l'utilisateur connecté est l'auteur du commentaire
    if (comment.user.toString() !== req.user._id.toString()) {
        res.status(401)
        throw new Error("Non autorisé à supprimer ce commentaire.")
    }

    await comment.deleteOne()

    res.status(200).json({ message: "Commentaire supprimé avec succès." })
})


module.exports = {
    createRecipe,
    getRecipes,
    searchRecipes,
    getRecipeById,
    getRecipesByUser,
    updateRecipe,
    deleteRecipe,
    addToFavorites,
    removeFromFavorites,
    getComments,
    addComment,
    deleteComment
}
