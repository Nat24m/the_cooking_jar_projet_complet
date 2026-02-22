import { useEffect } from "react";
import { Button, Typography, Card, CardBody } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useRecipeStore } from "../stores/recipeStore";
import Footer from "../components/Footer";

const Home = () => {
    const { userInfo } = useAuthStore();
    const { recipes, fetchRecipes } = useRecipeStore();

    useEffect(() => {
        fetchRecipes();
    }, [fetchRecipes]);

    // Stats fictives hardcodées
    const stats = [
        {
            count: 12,
            text: "recettes ajoutées à tes favoris",
            icon: "/illustrations/illus_bookmark_favorite.svg"
        },
        {
            count: 8,
            text: "personnes ont ajouté tes recettes",
            icon: "/illustrations/illus_add_jar.svg"
        },
        {
            count: 3,
            text: "recettes postées",
            icon: "/illustrations/illus_check.svg"
        },
        {
            count: 15,
            text: "commentaires laissés",
            icon: "/illustrations/illus_comment.svg"
        },
    ];

    const suggestedRecipes = recipes.slice(0, 4);

    // Avis utilisateurs fictifs
    const reviews = [
        {
            id: 1,
            body: "Avant, je n'aimais pas cuisiner car il me fallait toujours des heures avant de savoir ce que je voulais manger. Avec The cooking jar, l'inspiration n'est jamais loin et j'aime bien cuisiner !",
            author: "Recipe452"
        },
        {
            id: 2,
            body: "J'adore partager mes recettes de famille sur The cooking jar ! La communauté est super bienveillante et j'ai découvert plein de nouvelles recettes grâce aux autres utilisateurs. C'est devenu mon app préférée !",
            author: "avolonté_6288"
        },
        {
            id: 3,
            body: "Simple, intuitif et tellement pratique ! J'ai enfin trouvé une app qui me permet de sauvegarder toutes mes recettes préférées au même endroit. Plus besoin de chercher partout, tout est dans mon Jar !",
            author: "ChefEnHerbe_99"
        },
    ];

    // Obtenir le mois actuel
    const mois = new Date().toLocaleDateString('fr-FR', { month: 'long' });
    const moisCapitalized = mois.charAt(0).toUpperCase() + mois.slice(1);

    // Section pour utilisateur connecté
    const AuthenticatedHome = () => (
        <div className="bg-primaryBeige min-h-screen pb-10">
            {/* Section bannière principale */}
            <section className="mx-10 pt-10">
                <div className="relative rounded-xl overflow-hidden h-72">
                    <img
                        src="/recettes/banniere_accueil.jpg"
                        alt="Bannière recette"
                        className="w-full h-full object-cover object-[center_35%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30"></div>

                    {/* Message de bienvenue */}
                    <div className="absolute top-8 left-8">
                        <Typography
                            variant="h4"
                            className="text-primaryBrown font-bold bg-primaryBeige/95 px-6 py-3 rounded-lg inline-block shadow-md"
                        >
                            Nous sommes ravis de te revoir {userInfo?.username} !
                        </Typography>
                    </div>

                    {/* Bouton Poster une recette */}
                    <div className="absolute bottom-8 left-8">
                        <Link to="/recipes/new">
                            <Button
                                className="bg-primaryOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige"
                                size="lg"
                            >
                                Poster une recette
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section JarStats */}
            <section className="mx-10 mt-12">
                <Typography
                    variant="h3"
                    className="text-primaryBrown font-bold mb-8"
                >
                    Voici tes JarStats pour le mois de {moisCapitalized} :
                </Typography>

                {/* Grille de statistiques */}
                {stats.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                        {stats.map((stat, index) => (
                            <Card
                                key={index}
                                className="bg-primaryBrown transition-colors cursor-pointer shadow-md"
                            >
                                <CardBody className="text-center p-7">
                                    <Typography
                                        variant="small"
                                        className="text-primaryBeige font-bold mb-5 min-h-[60px] flex items-center justify-center text-sm leading-tight"
                                    >
                                        {stat.count} {stat.text}
                                    </Typography>
                                    {/* Icônes personnalisées */}
                                    <div className="flex justify-center items-center h-16">
                                        <img src={stat.icon} alt="icône" className="w-10 h-10" />
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Typography className="text-primaryBrown text-center py-10">
                        Aucune activité ce mois-ci. Commence par poster ta première recette !
                    </Typography>
                )}
            </section>

            {/* Section Suggestions de recettes */}
            <section className="mx-10 mt-16">
                <Typography
                    variant="h3"
                    className="text-primaryBrown font-bold mb-8"
                >
                    Suggestions de recettes pour toi :
                </Typography>

                {suggestedRecipes.length > 0 ? (
                    <div className="grid grid-cols-4 gap-6">
                        {suggestedRecipes.map((recipe) => (
                            <Link to={`/recipes/${recipe._id}`} key={recipe._id} className="block">
                                <Card className="bg-primaryBrown shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                                    <img
                                        src={recipe.imageUrl ? `http://localhost:5000${recipe.imageUrl}` : "/recettes/plats_page_recherche.jpg"}
                                        alt={recipe.title}
                                        className="h-48 w-full object-cover rounded-t-lg"
                                    />
                                    <CardBody>
                                        <Typography variant="h6" className="text-primaryBeige font-bold mb-2">
                                            {recipe.title}
                                        </Typography>
                                        <Typography variant="small" className="text-secondOrange">
                                            Par {recipe.author?.username || "Anonyme"}
                                        </Typography>
                                    </CardBody>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <Typography className="text-primaryBrown text-center py-10">
                        Aucune recette disponible pour le moment.
                    </Typography>
                )}
            </section>

            <Footer />
        </div>
    );

    // Section pour utilisateur non connecté (publique)
    const PublicHome = () => (
        <div className="bg-primaryBeige min-h-screen pb-10">
            {/* Section bannière principale */}
            <section className="mx-10 pt-10">
                <Typography
                    variant="h4"
                    className="text-primaryBrown font-bold mb-4"
                >
                    Bienvenue sur The cooking jar !
                </Typography>
                <div className="relative rounded-xl overflow-hidden h-64">
                    <img
                        src="/recettes/banniere_accueil.jpg"
                        alt="Bannière recette"
                        className="w-full h-full object-cover object-[center_35%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30"></div>

                    {/* Bouton Voir les recettes */}
                    <div className="absolute bottom-8 left-8">
                        <Link to="/recherche">
                            <Button
                                className="bg-primaryOrange hover:bg-primaryBrown uppercase font-bold shadow-md text-primaryBeige"
                                size="lg"
                            >
                                Voir les recettes
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section avis utilisateurs */}
            <section className="mx-10 mt-16">
                <Typography
                    variant="h4"
                    className="text-primaryBrown font-bold mb-8"
                >
                    Voici ce que nos utilisateurs en pensent :
                </Typography>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviews.map((review) => (
                        <Card key={review.id} className="bg-primaryBrown shadow-md">
                            <CardBody className="p-8 flex flex-col h-full">
                                {/* Corps du commentaire */}
                                <Typography className="text-primaryBeige mb-6 flex-grow leading-relaxed">
                                    {review.body}
                                </Typography>

                                {/* Auteur */}
                                <Typography className="text-primaryBeige font-semibold text-right mt-auto">
                                    — {review.author}
                                </Typography>
                            </CardBody>
                        </Card>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );

    // Afficher la bonne version selon l'état de connexion
    return userInfo ? <AuthenticatedHome /> : <PublicHome />;
};

export default Home;