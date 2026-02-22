import {
    Button,
    Card,
    CardBody,
    Input,
    Typography,
    Textarea,
    Select,
    Option,
    Spinner,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useRecipeStore } from "../stores/recipeStore.js";
import { useAuthStore } from "../stores/authStore.js";
import { toast } from "react-toastify";

// Regex de validation (identiques à NewRecipe)
const PATTERNS = {
    title: /^[a-zA-ZÀ-ÿ0-9\s'\-]+$/,
    text: /^[a-zA-ZÀ-ÿ0-9\s.,;:!?'"\-()°\n]+$/,
    ingredients: /^[a-zA-ZÀ-ÿ0-9\s.,;:!?'"\-()°/\n]+$/,
};

const EditRecipe = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useAuthStore();
    const { recipe, recipeLoading, fetchRecipeById, updateRecipe } = useRecipeStore();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");
    const [prepTime, setPrepTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [servings, setServings] = useState("");
    const [category, setCategory] = useState("");
    const [errors, setErrors] = useState({});
    const [loaded, setLoaded] = useState(false);

    // Charger la recette au montage
    useEffect(() => {
        fetchRecipeById(id);
    }, [id, fetchRecipeById]);

    // Pré-remplir les champs une fois la recette chargée
    useEffect(() => {
        if (recipe && !loaded) {
            setTitle(recipe.title || recipe.name || "");
            setDescription(recipe.description || "");
            setIngredients(
                recipe.ingredients
                    ? recipe.ingredients.map((ing) => ing.name || ing).join("\n")
                    : ""
            );
            setInstructions(recipe.instructions || "");
            setPrepTime(recipe.prepTime ? String(recipe.prepTime) : "");
            setCookTime(recipe.cookTime ? String(recipe.cookTime) : "");
            setServings(recipe.servings ? String(recipe.servings) : "");
            setCategory(
                Array.isArray(recipe.categories) && recipe.categories.length > 0
                    ? recipe.categories[0]
                    : recipe.category || ""
            );
            setLoaded(true);
        }
    }, [recipe, loaded, userInfo]);

    // Validation identique à NewRecipe
    const validateForm = () => {
        const newErrors = {};

        if (title && !PATTERNS.title.test(title)) {
            newErrors.title = "Le titre ne peut contenir que des lettres, chiffres, espaces, apostrophes et tirets";
        }

        if (description && !PATTERNS.text.test(description)) {
            newErrors.description = "La description contient des caractères non autorisés";
        }

        if (ingredients && !PATTERNS.ingredients.test(ingredients)) {
            newErrors.ingredients = "Les ingrédients contiennent des caractères non autorisés";
        }

        if (instructions && !PATTERNS.text.test(instructions)) {
            newErrors.instructions = "Les instructions contiennent des caractères non autorisés";
        }

        const prepTimeNum = parseInt(prepTime);
        if (prepTime && (prepTimeNum < 1 || prepTimeNum > 1440)) {
            newErrors.prepTime = "Le temps doit être entre 1 et 1440 minutes (24h)";
        }

        const cookTimeNum = parseInt(cookTime);
        if (cookTime && (cookTimeNum < 0 || cookTimeNum > 1440)) {
            newErrors.cookTime = "Le temps doit être entre 0 et 1440 minutes (24h)";
        }

        const servingsNum = parseInt(servings);
        if (servings && (servingsNum < 1 || servingsNum > 100)) {
            newErrors.servings = "Le nombre de portions doit être entre 1 et 100";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Veuillez corriger les erreurs dans le formulaire");
            return;
        }

        try {
            const ingredientsArray = ingredients
                .split("\n")
                .filter((line) => line.trim() !== "")
                .map((line) => ({ name: line.trim() }));

            const recipeData = {
                name: title,
                description,
                servings: servings ? parseInt(servings) : undefined,
                ingredients: ingredientsArray,
                categories: category ? [category] : [],
                instructions,
                prepTime: prepTime ? parseInt(prepTime) : undefined,
                cookTime: cookTime ? parseInt(cookTime) : undefined,
            };

            const result = await updateRecipe(id, recipeData);

            if (result) {
                toast.success("Recette modifiée avec succès !");
                navigate(`/recipes/${id}`);
            } else {
                toast.error("Erreur lors de la modification de la recette");
            }
        } catch (error) {
            console.log(error);
            toast.error("Une erreur est survenue");
        }
    };

    // Loader pendant le chargement de la recette
    if (recipeLoading && !loaded) {
        return (
            <div className="min-h-screen bg-primaryBeige flex items-center justify-center">
                <Spinner className="h-12 w-12" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-primaryBeige">
            <section className="min-h-screen flex items-center justify-center px-4 py-12">
                <div className="flex flex-row items-stretch gap-0">
                    <Card className="w-full max-w-4xl rounded-r-none shadow-2xl">
                        <CardBody className="flex flex-col gap-6 !bg-primaryBrown p-8">
                            <Typography variant="h3" className="text-primaryBeige mb-2">
                                Modifier la recette
                            </Typography>

                            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                {/* Info auteur */}
                                <div className="bg-primaryBeige/10 rounded-lg p-4">
                                    <Typography className="text-primaryBeige">
                                        Recette publiée par <span className="font-bold">{recipe?.author?.username || userInfo?.username}</span>
                                    </Typography>
                                </div>

                                {/* Titre de la recette */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-primaryBeige text-sm mb-1">
                                        Titre de la recette *
                                    </label>
                                    <Input
                                        className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden"
                                        size="lg"
                                        name="title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        error={!!errors.title}
                                        required
                                    />
                                    {errors.title && (
                                        <span className="text-red-300 text-xs mt-1">{errors.title}</span>
                                    )}
                                </div>

                                {/* Description */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-primaryBeige text-sm mb-1">
                                        Description
                                    </label>
                                    <Textarea
                                        className="!bg-primaryBeige !border-0"
                                        rows={3}
                                        name="description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        error={!!errors.description}
                                    />
                                    {errors.description && (
                                        <span className="text-red-300 text-xs mt-1">{errors.description}</span>
                                    )}
                                </div>

                                {/* Grille pour temps et portions */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-primaryBeige text-sm mb-1">
                                            Temps de préparation (min) *
                                        </label>
                                        <Input
                                            className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden"
                                            size="lg"
                                            type="number"
                                            name="prepTime"
                                            min="1"
                                            max="1440"
                                            value={prepTime}
                                            onChange={(e) => setPrepTime(e.target.value)}
                                            error={!!errors.prepTime}
                                            required
                                        />
                                        {errors.prepTime && (
                                            <span className="text-red-300 text-xs mt-1">{errors.prepTime}</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-primaryBeige text-sm mb-1">
                                            Temps de cuisson (min) *
                                        </label>
                                        <Input
                                            className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden"
                                            size="lg"
                                            type="number"
                                            name="cookTime"
                                            min="0"
                                            max="1440"
                                            value={cookTime}
                                            onChange={(e) => setCookTime(e.target.value)}
                                            error={!!errors.cookTime}
                                            required
                                        />
                                        {errors.cookTime && (
                                            <span className="text-red-300 text-xs mt-1">{errors.cookTime}</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-primaryBeige text-sm mb-1">
                                            Nombre de portions *
                                        </label>
                                        <Input
                                            className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden"
                                            size="lg"
                                            type="number"
                                            name="servings"
                                            min="1"
                                            max="100"
                                            value={servings}
                                            onChange={(e) => setServings(e.target.value)}
                                            error={!!errors.servings}
                                            required
                                        />
                                        {errors.servings && (
                                            <span className="text-red-300 text-xs mt-1">{errors.servings}</span>
                                        )}
                                    </div>
                                </div>

                                {/* Catégorie */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-primaryBeige text-sm mb-1">
                                        Catégorie
                                    </label>
                                    <Select
                                        className="!bg-primaryBeige !border-0"
                                        labelProps={{ className: "!text-primaryBrown" }}
                                        size="lg"
                                        label="Sélectionner une catégorie"
                                        value={category}
                                        onChange={(value) => setCategory(value)}
                                    >
                                        <Option value="Entrée">Entrée</Option>
                                        <Option value="Plat principal">Plat principal</Option>
                                        <Option value="Dessert">Dessert</Option>
                                        <Option value="En-cas">En-cas</Option>
                                    </Select>
                                </div>

                                {/* Ingrédients */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-primaryBeige text-sm mb-1">
                                        Ingrédients *
                                    </label>
                                    <Textarea
                                        className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden placeholder:text-primaryBrown"
                                        rows={6}
                                        name="ingredients"
                                        placeholder="Listez les ingrédients, un par ligne"
                                        value={ingredients}
                                        onChange={(e) => setIngredients(e.target.value)}
                                        error={!!errors.ingredients}
                                        required
                                    />
                                    {errors.ingredients && (
                                        <span className="text-red-300 text-xs mt-1">{errors.ingredients}</span>
                                    )}
                                </div>

                                {/* Instructions */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-primaryBeige text-sm mb-1">
                                        Instructions *
                                    </label>
                                    <Textarea
                                        className="!bg-primaryBeige !border-0 peer-required:after:!hidden [&+label]:after:!hidden placeholder:text-primaryBrown"
                                        rows={8}
                                        name="instructions"
                                        placeholder="Décrivez les étapes de préparation"
                                        value={instructions}
                                        onChange={(e) => setInstructions(e.target.value)}
                                        error={!!errors.instructions}
                                        required
                                    />
                                    {errors.instructions && (
                                        <span className="text-red-300 text-xs mt-1">{errors.instructions}</span>
                                    )}
                                </div>

                                {/* Boutons */}
                                <div className="flex gap-4 mt-4">
                                    <Button
                                        type="submit"
                                        fullWidth
                                        className="!bg-primaryOrange !text-primaryBeige hover:!bg-primaryOrange/90 shadow-lg hover:shadow-xl transition-all"
                                        disabled={recipeLoading}
                                    >
                                        {recipeLoading ? "Modification..." : "Enregistrer les modifications"}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outlined"
                                        fullWidth
                                        className="!border-primaryBeige !text-primaryBeige hover:!bg-primaryBeige/10"
                                        onClick={() => navigate(`/recipes/${id}`)}
                                    >
                                        Annuler
                                    </Button>
                                </div>
                            </form>
                        </CardBody>
                    </Card>
                    <div className="w-96 rounded-r-lg overflow-hidden shadow-2xl">
                        <img
                            src="/recettes/plats_page_recherche.jpg"
                            alt="Modifier la recette"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EditRecipe;
