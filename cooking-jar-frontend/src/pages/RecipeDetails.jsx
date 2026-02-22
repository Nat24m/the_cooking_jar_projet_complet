import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Typography, Button, Textarea } from "@material-tailwind/react";
import { useRecipeStore } from "../stores/recipeStore";
import { useAuthStore } from "../stores/authStore";
import { toast } from "react-toastify";
import Footer from "../components/Footer";

const RecipeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useAuthStore();
    const { recipe, recipeLoading, fetchRecipeById, addFavorite, removeFavorite, deleteRecipe, favorites, fetchFavorites, comments, fetchComments, addComment, deleteComment } = useRecipeStore();
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState("");

    // Récupérer la recette et les favoris au chargement
    useEffect(() => {
        fetchRecipeById(id);
        if (userInfo) {
            fetchFavorites();
        }
    }, [id, fetchRecipeById, userInfo, fetchFavorites]);

    // Vérifier si la recette est dans les favoris de l'utilisateur
    const isFavorite = Array.isArray(favorites) && favorites.some((fav) => fav._id === id);

    // Vérifier si l'utilisateur connecté est bien l'auteur de la recette
    const isAuthor = userInfo && recipe?.author?._id === userInfo._id;

    // Charger les commentaires quand on ouvre le panneau
    useEffect(() => {
        if (showComments) {
            fetchComments(id);
        }
    }, [showComments, id, fetchComments]);

    // Poster un commentaire
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        const result = await addComment(id, commentText.trim());
        if (result) {
            setCommentText("");
            toast.success("Commentaire publié !");
        } else {
            toast.error("Erreur lors de la publication du commentaire");
        }
    };

    // Supprimer un commentaire
    const handleDeleteComment = async (commentId) => {
        const result = await deleteComment(id, commentId);
        if (result) {
            toast.success("Commentaire supprimé");
        } else {
            toast.error("Erreur lors de la suppression du commentaire");
        }
    };

    // Gérer l'ajout / retrait des favoris
    const handleFavorite = async () => {
        if (!userInfo) {
            navigate("/login");
            return;
        }
        if (isFavorite) {
            await removeFavorite(id);
        } else {
            await addFavorite(id);
        }
        fetchFavorites();
    };

    // Gérer la suppression
    const handleDelete = async () => {
        const confirmed = window.confirm("Es-tu sûr de vouloir supprimer cette recette ?");
        if (confirmed) {
            const success = await deleteRecipe(id);
            if (success) {
                navigate("/");
            }
        }
    };

    // Loader
    if (recipeLoading) {
        return (
            <div className="bg-primaryBeige min-h-screen pb-10">
                <section className="mx-10 pt-10">
                    <Typography className="text-primaryBrown text-center py-10 text-xl">
                        Chargement de la recette...
                    </Typography>
                </section>
                <Footer />
            </div>
        );
    }

    // Recette introuvable
    if (!recipe) {
        return (
            <div className="bg-primaryBeige min-h-screen pb-10">
                <section className="mx-10 pt-10">
                    <Typography className="text-primaryBrown text-center py-10 text-xl">
                        Recette introuvable.
                    </Typography>
                    <div className="text-center">
                        <Link to="/">
                            <Button className="bg-secondOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige">
                                Retour à l'accueil
                            </Button>
                        </Link>
                    </div>
                </section>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-primaryBeige min-h-screen pb-10">
            <section className="mx-10 pt-10">
                {/* Conteneur principal de la recette */}
                <div className="bg-secondOrange rounded-xl p-10 shadow-lg">

                    {/* Auteur */}
                    <Typography variant="small" className="text-primaryBrown font-semibold mb-1">
                        Par {recipe.author?.username || "Utilisateur inconnu"}
                    </Typography>

                    {/* Titre */}
                    <Typography variant="h2" className="text-primaryBrown font-bold mb-6">
                        {recipe.title}
                    </Typography>

                    {/* Image de la recette */}
                    <div className="rounded-xl overflow-hidden w-full h-[400px] mb-6">
                        {recipe.imageUrl ? (
                            <img
                                src={`http://localhost:5000${recipe.imageUrl}`}
                                alt={recipe.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-primaryBrown/20 flex items-center justify-center">
                                <Typography className="text-primaryBrown text-lg">
                                    Pas d'image disponible
                                </Typography>
                            </div>
                        )}
                    </div>

                    {/* Infos rapides : difficulté, temps, portions */}
                    <div className="flex gap-8 mb-6">
                        {recipe.difficulty && (
                            <Typography className="text-primaryBrown font-semibold">
                                Difficulté : {recipe.difficulty}
                            </Typography>
                        )}
                        <Typography className="text-primaryBrown font-semibold">
                            Préparation : {recipe.prepTime} min
                        </Typography>
                        <Typography className="text-primaryBrown font-semibold">
                            Cuisson : {recipe.cookTime} min
                        </Typography>
                        <Typography className="text-primaryBrown font-semibold">
                            Portions : {recipe.servings}
                        </Typography>
                    </div>

                    {/* Catégorie */}
                    {recipe.category && (
                        <Typography className="text-primaryBrown font-semibold mb-6">
                            Catégorie : {recipe.category}
                        </Typography>
                    )}

                    {/* Description */}
                    {recipe.description && (
                        <div className="bg-primaryBrown rounded-xl p-8 mb-6">
                            <Typography variant="h4" className="text-primaryBeige font-bold mb-4">
                                Description
                            </Typography>
                            <Typography className="text-primaryBeige whitespace-pre-line leading-relaxed">
                                {recipe.description}
                            </Typography>
                        </div>
                    )}

                    {/* Icônes favoris et commentaire */}
                    <div className="flex items-center gap-6 mb-8">
                        {/* Bouton Favoris */}
                        <button onClick={handleFavorite} className="flex items-center gap-2 group">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 -960 960 960"
                                fill="#903E1F"
                                className={`w-7 h-7 group-hover:scale-110 transition-transform ${isFavorite ? "opacity-100" : "opacity-50"}`}
                            >
                                <path d="M480-388q51-47 82.5-77.5T611-518q17-22 23-38.5t6-35.5q0-36-26-62t-62-26q-21 0-40.5 8.5T480-648q-12-15-31-23.5t-41-8.5q-36 0-62 26t-26 62q0 19 5.5 35t22.5 38q17 22 48 52.5t84 78.5ZM200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Zm80-122 200-86 200 86v-518H280v518Zm0-518h400-400Z"/>
                            </svg>
                            <Typography className="text-primaryBrown font-semibold">
                                {isFavorite ? "Dans tes favoris" : "Ajouter aux favoris"}
                            </Typography>
                        </button>

                        {/* Bouton Commentaires */}
                        <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-2 group">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 -960 960 960"
                                fill="#903E1F"
                                className={`w-7 h-7 group-hover:scale-110 transition-transform ${showComments ? "opacity-100" : "opacity-50"}`}
                            >
                                <path d="M240-400h480v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80ZM880-80 720-240H160q-33 0-56.5-23.5T80-320v-480q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v720ZM160-320h594l46 45v-525H160v480Zm0 0v-480 480Z"/>
                            </svg>
                            <Typography className="text-primaryBrown font-semibold">
                                Commentaires
                            </Typography>
                        </button>
                    </div>

                    {/* Panneau commentaires (collapse) */}
                    {showComments && (
                        <div className="bg-primaryBrown rounded-xl p-8 mb-8">
                            <Typography variant="h4" className="text-primaryBeige font-bold mb-4">
                                Commentaires
                            </Typography>

                            {/* Liste des commentaires */}
                            {comments.length === 0 ? (
                                <Typography className="text-primaryBeige/70 mb-4">
                                    Aucun commentaire pour le moment. Soyez le premier !
                                </Typography>
                            ) : (
                                <div className="flex flex-col gap-4 mb-4">
                                    {comments.map((comment) => (
                                        <div key={comment._id} className="bg-primaryBeige/10 rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <Typography className="text-primaryBeige font-semibold text-sm">
                                                    {comment.user?.username || "Utilisateur inconnu"} — {new Date(comment.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                                                </Typography>
                                                {userInfo && comment.user?._id === userInfo._id && (
                                                    <button
                                                        onClick={() => handleDeleteComment(comment._id)}
                                                        className="text-primaryBeige/50 hover:text-red-300 transition-colors"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className="w-5 h-5">
                                                            <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                            <Typography className="text-primaryBeige whitespace-pre-line">
                                                {comment.text}
                                            </Typography>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Formulaire d'ajout (utilisateur connecté uniquement) */}
                            {userInfo ? (
                                <form onSubmit={handleAddComment} className="flex flex-col gap-3">
                                    <Textarea
                                        className="!bg-primaryBeige !border-0 placeholder:text-primaryBrown"
                                        rows={3}
                                        placeholder="Ecrire un commentaire..."
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                    />
                                    <div>
                                        <Button
                                            type="submit"
                                            className="bg-primaryOrange hover:bg-secondOrange uppercase font-bold shadow-md text-primaryBeige"
                                            disabled={!commentText.trim()}
                                        >
                                            Publier
                                        </Button>
                                    </div>
                                </form>
                            ) : (
                                <Typography className="text-primaryBeige/70 text-sm">
                                    <Link to="/login" className="underline hover:text-primaryBeige">Connecte-toi</Link> pour laisser un commentaire.
                                </Typography>
                            )}
                        </div>
                    )}

                    {/* Ingrédients */}
                    <div className="mb-8">
                        <Typography variant="h4" className="text-primaryBrown font-bold mb-4">
                            Ingrédients
                        </Typography>
                        <ul className="list-disc list-inside">
                            {recipe.ingredients?.map((ingredient, index) => (
                                <li key={index} className="text-primaryBrown mb-1">
                                    <span className="font-semibold">{ingredient.name}</span>
                                    {ingredient.quantity && (
                                        <span> — {ingredient.quantity}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Conteneur des étapes */}
                    <div className="bg-primaryBrown rounded-xl p-8">
                        <Typography variant="h4" className="text-primaryBeige font-bold mb-4">
                            Étapes de préparation
                        </Typography>
                        <Typography className="text-primaryBeige whitespace-pre-line leading-relaxed">
                            {recipe.instructions}
                        </Typography>
                    </div>

                    {/* Boutons modifier / supprimer si l'utilisateur est l'auteur */}
                    {isAuthor && (
                        <div className="flex gap-4 mt-8">
                            <Link to={`/recipes/${id}/edit`}>
                                <Button className="bg-primaryOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige">
                                    Modifier la recette
                                </Button>
                            </Link>
                            <Button
                                onClick={handleDelete}
                                className="bg-primaryOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige"
                            >
                                Supprimer la recette
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default RecipeDetails;
