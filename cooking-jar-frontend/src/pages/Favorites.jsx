import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Typography, Button } from "@material-tailwind/react";
import { useRecipeStore } from "../stores/recipeStore";
import Footer from "../components/Footer";

const Favorites = () => {
    const { favorites, fetchFavorites, recipeLoading } = useRecipeStore();

    // Récupérer les favoris au chargement de la page
    useEffect(() => {
        fetchFavorites();
    }, [fetchFavorites]);

    return (
        <div className="bg-primaryBeige min-h-screen pb-10">
            {/* Section titre et bannière */}
            <section className="mx-10 pt-10">
                <Typography
                    variant="h3"
                    className="text-primaryBrown font-bold mb-6 text-center"
                >
                    Mes favoris
                </Typography>

                <div className="flex justify-center mb-10">
                    <div className="relative rounded-xl overflow-hidden w-[600px] h-[400px] shadow-lg">
                        <img
                            src="/recettes/cupcakes_desserts.jpg"
                            alt="Image favoris"
                            className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30"></div>
                    </div>
                </div>
            </section>

            {/* Liste des recettes favorites ou message si vide */}
            <section className="mx-10">
                {recipeLoading ? (
                    <Typography className="text-primaryBrown text-center py-10 text-xl">
                        Chargement de tes favoris...
                    </Typography>
                ) : favorites.length > 0 ? (
                    <div className="grid grid-cols-3 gap-6">
                        {favorites.map((recipe) => (
                            <Link
                                to={`/recipes/${recipe._id}`}
                                key={recipe._id}
                                className="block"
                            >
                                <div className="bg-primaryBrown rounded-lg p-5 hover:shadow-xl transition-all hover:scale-105 border-2 border-primaryBrown">
                                    <Typography
                                        variant="h6"
                                        className="text-primaryBeige font-semibold"
                                    >
                                        {recipe.title}
                                    </Typography>
                                    {recipe.author && (
                                        <Typography
                                            variant="small"
                                            className="text-primaryBeige/80 mt-2"
                                        >
                                            Par {recipe.author.username || recipe.author}
                                        </Typography>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <Typography
                            variant="h5"
                            className="text-primaryBrown mb-6 font-semibold"
                        >
                            Tu n'as pas encore de recette favorite
                        </Typography>
                        <Typography
                            className="text-primaryBrown mb-8 text-lg"
                        >
                            Découvre de délicieuses recettes et ajoute-les à tes favoris !
                        </Typography>
                        <Link to="/recherche">
                            <Button
                                className="bg-primaryOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige"
                                size="lg"
                            >
                                Voir les recettes
                            </Button>
                        </Link>
                    </div>
                )}
            </section>

            <Footer />
        </div>
    );
};

export default Favorites;