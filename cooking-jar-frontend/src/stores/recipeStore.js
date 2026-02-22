// Import des librairies
import axios from "axios";
import { create } from "zustand";

// On configure axios pour qu'il accepte les "credentials" (token, cookies, etc.)
axios.defaults.withCredentials = true;

// On crée notre store pour les recettes
export const useRecipeStore = create((set) => ({
    // states
    recipes: [],         // Liste des recettes (page d'accueil, résultats de recherche, etc.)
    recipe: null,        // Une seule recette (page détail)
    searchResults: [],   // Résultats de recherche
    favorites: [],       // Liste des recettes favorites
    userRecipes: [],     // Liste des recettes publiées par l'utilisateur connecté
    comments: [],        // Liste des commentaires de la recette affichée
    message: "",         // Message d'erreur ou de succès
    recipeLoading: false, // Loader spécifique pour les actions recettes


    // Rechercher des recettes par mot-clé, catégorie et temps de préparation
    searchRecipes: async (params) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const query = new URLSearchParams();
            if (params.q) query.append("q", params.q);
            if (params.category) query.append("category", params.category);
            if (params.prepTime) query.append("prepTime", params.prepTime);

            const response = await axios.get(`http://localhost:5000/api/recipes/search?${query.toString()}`);
            set(() => ({
                searchResults: response.data,
                message: "",
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                searchResults: [],
                message: error.response?.data || "Erreur lors de la recherche",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Récupérer toutes les recettes
    fetchRecipes: async () => {
        set((state) => ({ recipeLoading: !state.recipeLoading })); // 1. J'active le loader
        try {
            const response = await axios.get("http://localhost:5000/api/recipes"); // 2. J'appelle le backend
            set(() => ({
                recipes: response.data,  // 3. Je stocke la liste des recettes
                message: "",
            }));
            return response.data;      // 4. Je renvoie les données pour le composant si besoin
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors du chargement des recettes",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading })); // 5. Je coupe le loader
        }
    },

    // Récupérer une seule recette par son id (page détail)
    fetchRecipeById: async (id) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const response = await axios.get(`http://localhost:5000/api/recipes/${id}`);
            set(() => ({
                recipe: response.data,
                message: "",
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors du chargement de la recette",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Récupérer les recettes publiées par un utilisateur
    fetchUserRecipes: async (userId) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const response = await axios.get(`http://localhost:5000/api/recipes/user/${userId}`);
            set(() => ({
                userRecipes: response.data,
                message: "",
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors du chargement des recettes utilisateur",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Récupérer les recettes favorites de l'utilisateur connecté
    fetchFavorites: async () => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const response = await axios.get("http://localhost:5000/api/user/favorites");
            set(() => ({
                favorites: response.data.favorites,
                message: "",
            }));
            return response.data.favorites;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors du chargement des favoris",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Ajouter une recette aux favoris
    addFavorite: async (recipeId) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            await axios.post(
                `http://localhost:5000/api/recipes/${recipeId}/favorite`
            );
            set(() => ({
                message: "",
            }));
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de l'ajout aux favoris",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Supprimer une recette des favoris
    removeFavorite: async (recipeId) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            await axios.post(
                `http://localhost:5000/api/recipes/${recipeId}/unfavorite`
            );
            set(() => ({
                message: "",
            }));
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de la suppression des favoris",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Créer une nouvelle recette
    createRecipe: async (data) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const config = data instanceof FormData
                ? { headers: { "Content-Type": "multipart/form-data" } }
                : {};
            const response = await axios.post("http://localhost:5000/api/recipes", data, config);
            // On ajoute la nouvelle recette à la liste existante
            set((state) => ({
                recipes: [...state.recipes, response.data],
                message: "",
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de la création de la recette",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Mettre à jour une recette
    updateRecipe: async (id, data) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            const response = await axios.put(
                `http://localhost:5000/api/recipes/${id}`,
                data
            );
            set((state) => ({
                recipes: state.recipes.map((r) =>
                    r.id === id ? response.data : r
                ),
                recipe: response.data, // si on est sur la page détail
                message: "",
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de la mise à jour de la recette",
            }));
            return null;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },

    // Récupérer les commentaires d'une recette
    fetchComments: async (recipeId) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/recipes/${recipeId}/comments`);
            set(() => ({
                comments: response.data,
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                comments: [],
                message: error.response?.data || "Erreur lors du chargement des commentaires",
            }));
            return null;
        }
    },

    // Ajouter un commentaire à une recette
    addComment: async (recipeId, text) => {
        try {
            const response = await axios.post(`http://localhost:5000/api/recipes/${recipeId}/comments`, { text });
            set((state) => ({
                comments: [...state.comments, response.data],
            }));
            return response.data;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de l'ajout du commentaire",
            }));
            return null;
        }
    },

    // Supprimer un commentaire
    deleteComment: async (recipeId, commentId) => {
        try {
            await axios.delete(`http://localhost:5000/api/recipes/${recipeId}/comments/${commentId}`);
            set((state) => ({
                comments: state.comments.filter((c) => c._id !== commentId),
            }));
            return true;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de la suppression du commentaire",
            }));
            return false;
        }
    },

    // Supprimer une recette
    deleteRecipe: async (id) => {
        set((state) => ({ recipeLoading: !state.recipeLoading }));
        try {
            await axios.delete(`http://localhost:5000/api/recipes/${id}`);
            set((state) => ({
                recipes: state.recipes.filter((r) => r.id !== id),
                message: "",
            }));
            return true;
        } catch (error) {
            set(() => ({
                message: error.response?.data || "Erreur lors de la suppression de la recette",
            }));
            return false;
        } finally {
            set((state) => ({ recipeLoading: !state.recipeLoading }));
        }
    },
}));
