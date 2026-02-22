import { useState } from "react";
import { Link } from "react-router-dom";
import { Typography, Input, Select, Option, Button } from "@material-tailwind/react";
import { useRecipeStore } from "../stores/recipeStore";
import Footer from "../components/Footer";

const Search = () => {
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [prepTime, setPrepTime] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    const { searchResults, recipeLoading, searchRecipes } = useRecipeStore();

    // Lancer la recherche
    const handleSearch = async (e) => {
        e.preventDefault();
        setHasSearched(true);
        await searchRecipes({ q: keyword, category, prepTime });
    };

    // Réinitialiser les filtres
    const handleReset = () => {
        setKeyword("");
        setCategory("");
        setPrepTime("");
        setHasSearched(false);
    };

    return (
        <div className="bg-primaryBeige min-h-screen pb-10">
            {/* Section titre */}
            <section className="mx-10 pt-10">
                <Typography
                    variant="h3"
                    className="text-primaryBrown font-bold mb-8 text-center"
                >
                    Rechercher une recette
                </Typography>
            </section>

            {/* Section barre de recherche et filtres */}
            <section className="mx-10 mb-10">
                <form onSubmit={handleSearch} className="bg-primaryBrown rounded-xl p-6 shadow-lg">
                    {/* Barre de recherche */}
                    <div className="mb-5">
                        <Input
                            className="!bg-primaryBeige !border-0"
                            labelProps={{ className: "!text-primaryBrown" }}
                            size="lg"
                            label="Rechercher par mot-clé..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>

                    {/* Filtres */}
                    <div className="grid grid-cols-3 gap-4 mb-5">
                        {/* Filtre catégorie */}
                        <div>
                            <Select
                                className="!bg-primaryBeige !border-0"
                                labelProps={{ className: "!text-primaryBrown" }}
                                size="lg"
                                label="Catégorie"
                                value={category}
                                onChange={(value) => setCategory(value)}
                            >
                                <Option value="Entrée">Entrée</Option>
                                <Option value="Plat principal">Plat principal</Option>
                                <Option value="Dessert">Dessert</Option>
                                <Option value="En-cas">En-cas</Option>
                            </Select>
                        </div>

                        {/* Filtre temps de préparation */}
                        <div>
                            <Select
                                className="!bg-primaryBeige !border-0"
                                labelProps={{ className: "!text-primaryBrown" }}
                                size="lg"
                                label="Temps de préparation"
                                value={prepTime}
                                onChange={(value) => setPrepTime(value)}
                            >
                                <Option value="15">Moins de 15 min</Option>
                                <Option value="30">Moins de 30 min</Option>
                                <Option value="60">Moins de 1h</Option>
                                <Option value="120">Moins de 2h</Option>
                            </Select>
                        </div>

                        {/* Bouton réinitialiser */}
                        <div className="flex items-center">
                            <Button
                                type="button"
                                variant="outlined"
                                className="!border-primaryBeige !text-primaryBeige hover:!bg-primaryBeige/10 w-full"
                                size="lg"
                                onClick={handleReset}
                            >
                                Réinitialiser
                            </Button>
                        </div>
                    </div>

                    {/* Bouton rechercher */}
                    <Button
                        type="submit"
                        className="!bg-primaryOrange !text-primaryBeige hover:!bg-primaryOrange/90 shadow-lg w-full"
                        size="lg"
                        disabled={recipeLoading}
                    >
                        {recipeLoading ? "Recherche en cours..." : "Rechercher"}
                    </Button>
                </form>
            </section>

            {/* Section image */}
            <section className="mx-10 mb-10 flex justify-center">
                <div className="rounded-xl overflow-hidden h-80 w-1/2 shadow-lg">
                    <img
                        src="/recettes/recette_page_post.jpg"
                        alt="Image de nourriture"
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Section résultats */}
            <section className="mx-10">
                {recipeLoading ? (
                    <Typography className="text-primaryBrown text-center py-10 text-xl">
                        Chargement des résultats...
                    </Typography>
                ) : hasSearched && searchResults.length > 0 ? (
                    <>
                        <Typography
                            variant="h5"
                            className="text-primaryBrown font-bold mb-6"
                        >
                            {searchResults.length} résultat{searchResults.length > 1 ? "s" : ""} trouvé{searchResults.length > 1 ? "s" : ""}
                        </Typography>
                        <div className="grid grid-cols-3 gap-6">
                            {searchResults.map((recipe) => (
                                <Link
                                    to={`/recipes/${recipe._id}`}
                                    key={recipe._id}
                                    className="block"
                                >
                                    <div className="relative rounded-xl overflow-hidden h-64 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer">
                                        <img
                                            src={recipe.imageUrl ? `http://localhost:5000${recipe.imageUrl}` : "/recettes/plats_page_recherche.jpg"}
                                            alt={recipe.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-0 left-0 right-0 p-4">
                                            <Typography
                                                variant="h5"
                                                className="text-primaryBeige font-bold"
                                            >
                                                {recipe.title}
                                            </Typography>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </>
                ) : hasSearched ? (
                    <div className="text-center py-10">
                        <Typography
                            variant="h5"
                            className="text-primaryBrown mb-4 font-semibold"
                        >
                            Aucune recette trouvée
                        </Typography>
                        <Typography className="text-primaryBrown text-lg">
                            Essaie avec d'autres mots-clés ou modifie tes filtres.
                        </Typography>
                    </div>
                ) : null}
            </section>

            <Footer />
        </div>
    );
};

export default Search;
