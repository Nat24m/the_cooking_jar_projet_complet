import {
    Button,
    Card,
    CardBody,
    Collapse,
    Input,
    Typography,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore.js";
import { useUserStore } from "../stores/userStore.js";
import { useRecipeStore } from "../stores/recipeStore.js";
import Footer from "../components/Footer.jsx";

const Profile = () => {
    // States pour les "collapses"
    const [openUsername, setOpenUsername] = useState(false);
    const [openEmail, setOpenEmail] = useState(false);
    const [openPassword, setOpenPassword] = useState(false);

    // import des recettes utilisateur depuis "recipeStore"
    const { userRecipes, fetchUserRecipes, recipeLoading } = useRecipeStore();

    // import de UserInfo depuis "authStore" et la méthode "Update"
    const userInfo = useAuthStore((state) => state.userInfo);
    const setCredentials = useAuthStore((state) => state.setCredentials);

    const updateUser = useUserStore((state) => state.updateUser);
    const user = useUserStore((state) => state.user);

    // State pour inputs du formulaire
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    // Méthodes pour ouvrir/fermer les collapses
    const toggleOpenUsername = () => setOpenUsername((v) => !v);
    const toggleOpenEmail = () => setOpenEmail((v) => !v);
    const toggleOpenPassword = () => setOpenPassword((v) => !v);

    // Utilisé pour mettre à jour le composant si l'utilisateur est modifié
    useEffect(() => {
        if (user) {
            setCredentials(user);
        }
    }, [user, setCredentials]);

    // Récupérer les recettes de l'utilisateur au chargement
    useEffect(() => {
        if (userInfo?._id) {
            fetchUserRecipes(userInfo._id);
        }
    }, [userInfo, fetchUserRecipes]);

    // Méthode pour gérer l'update des infos utilisateur
    const handleSubmit = async (e, data) => {
        e.preventDefault();

        // Évite le crash si userInfo n'est pas encore prêt
        if (!userInfo?._id) return;

        try {
            const datas = {
                _id: userInfo._id,
                input: data,
            };
            await updateUser(datas);
        } catch (err) {
            console.log(err);
        }
    };

    const displayedEmail = userInfo?.mail ?? userInfo?.email ?? "";

    return (
        <div className="min-h-screen bg-primaryBeige">
            <section className="mx-auto max-w-4xl px-4 py-12">
                <div className="w-full h-64 rounded-lg overflow-hidden shadow-2xl mb-8">
                    <img
                        src="/recettes/brownies.jpg"
                        alt="Décoration culinaire"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Section Mes recettes */}
                <Card className="shadow-2xl mb-8 rounded-lg">
                    <CardBody className="!bg-primaryBrown p-10">
                        <Typography variant="h2" className="text-primaryBeige mb-6">
                            Mes recettes
                        </Typography>
                        {recipeLoading ? (
                            <Typography className="text-primaryBeige/70 italic">
                                Chargement de tes recettes...
                            </Typography>
                        ) : userRecipes.length > 0 ? (
                            <div className="grid grid-cols-3 gap-4">
                                {userRecipes.map((recipe) => (
                                    <Link
                                        to={`/recipes/${recipe._id}`}
                                        key={recipe._id}
                                        className="block"
                                    >
                                        <div className="bg-primaryBeige rounded-lg p-4 hover:shadow-xl transition-all hover:scale-105">
                                            <Typography
                                                variant="h6"
                                                className="text-primaryBrown font-semibold"
                                            >
                                                {recipe.title}
                                            </Typography>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <Typography className="text-primaryBeige/70 italic">
                                Tu n'as pas encore publié de recette.
                            </Typography>
                        )}
                    </CardBody>
                </Card>

                {/* Section Paramètres */}
                <Card className="shadow-2xl rounded-lg">
                    <CardBody className="!bg-primaryBrown p-10">
                        <Typography variant="h2" className="text-primaryBeige mb-8">
                            Mes paramètres
                        </Typography>

                        <div className="flex flex-col items-center gap-4">
                            {/* Section Pseudo */}
                            <div className="flex items-center gap-6 border-2 border-primaryBeige rounded-lg p-4 w-full max-w-2xl">
                                <div className="flex flex-wrap gap-6 justify-between items-center w-full">
                                    <Typography className="text-primaryBeige font-semibold min-w-[120px]">
                                        Pseudo :
                                    </Typography>

                                    <Typography className="text-primaryBeige flex-1">
                                        {userInfo?.username ?? ""}
                                    </Typography>

                                    <button
                                        onClick={toggleOpenUsername}
                                        className="cursor-pointer hover:opacity-70 transition-opacity"
                                    >
                                        <img
                                            src="/illustrations/illus_edit_profile.svg"
                                            alt="Modifier"
                                            className="w-6 h-6"
                                        />
                                    </button>

                                    <Collapse open={openUsername} className="w-full">
                                        <Card className="my-4 mx-auto">
                                            <CardBody className="!bg-primaryBeige flex gap-4">
                                                <Input
                                                    type="text"
                                                    className="!bg-white !border-primaryBrown"
                                                    label="Nouveau pseudo"
                                                    name="pseudo"
                                                    value={username}
                                                    onChange={(e) => setUsername(e.target.value)}
                                                />
                                                <Button
                                                    className="!bg-primaryOrange !text-primaryBeige hover:!bg-primaryOrange/90"
                                                    onClick={(e) => handleSubmit(e, { username })}
                                                >
                                                    Modifier
                                                </Button>
                                            </CardBody>
                                        </Card>
                                    </Collapse>
                                </div>
                            </div>

                            {/* Section Email */}
                            <div className="flex items-center gap-6 border-2 border-primaryBeige rounded-lg p-4 w-full max-w-2xl">
                                <div className="flex flex-wrap gap-6 justify-between items-center w-full">
                                    <Typography className="text-primaryBeige font-semibold min-w-[120px]">
                                        Email :
                                    </Typography>

                                    <Typography className="text-primaryBeige flex-1">
                                        {displayedEmail}
                                    </Typography>

                                    <button
                                        onClick={toggleOpenEmail}
                                        className="cursor-pointer hover:opacity-70 transition-opacity"
                                    >
                                        <img
                                            src="/illustrations/illus_edit_profile.svg"
                                            alt="Modifier"
                                            className="w-6 h-6"
                                        />
                                    </button>

                                    <Collapse open={openEmail} className="w-full">
                                        <Card className="my-4 mx-auto">
                                            <CardBody className="!bg-primaryBeige flex gap-4">
                                                <Input
                                                    type="email"
                                                    className="!bg-white !border-primaryBrown"
                                                    label="Nouvel email"
                                                    name="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                />
                                                <Button
                                                    className="!bg-primaryOrange !text-primaryBeige hover:!bg-primaryOrange/90"
                                                    onClick={(e) => handleSubmit(e, { email })}
                                                >
                                                    Modifier
                                                </Button>
                                            </CardBody>
                                        </Card>
                                    </Collapse>
                                </div>
                            </div>

                            {/* Section Mot de passe */}
                            <div className="flex items-center gap-6 border-2 border-primaryBeige rounded-lg p-4 w-full max-w-2xl">
                                <div className="flex flex-wrap gap-6 justify-between items-center w-full">
                                    <Typography className="text-primaryBeige font-semibold min-w-[120px]">
                                        Mot de passe :
                                    </Typography>

                                    <Typography className="text-primaryBeige flex-1">
                                        *******
                                    </Typography>

                                    <button
                                        onClick={toggleOpenPassword}
                                        className="cursor-pointer hover:opacity-70 transition-opacity"
                                    >
                                        <img
                                            src="/illustrations/illus_edit_profile.svg"
                                            alt="Modifier"
                                            className="w-6 h-6"
                                        />
                                    </button>

                                    <Collapse open={openPassword} className="w-full">
                                        <Card className="my-4 mx-auto">
                                            <CardBody className="!bg-primaryBeige flex flex-col gap-4">
                                                <Input
                                                    type="password"
                                                    className="!bg-white !border-primaryBrown"
                                                    label="Ancien mot de passe"
                                                    name="old_password"
                                                    value={oldPassword}
                                                    onChange={(e) => setOldPassword(e.target.value)}
                                                />
                                                <Input
                                                    type="password"
                                                    className="!bg-white !border-primaryBrown"
                                                    label="Nouveau mot de passe"
                                                    name="new_password"
                                                    value={newPassword}
                                                    onChange={(e) => setNewPassword(e.target.value)}
                                                />
                                                <Button
                                                    className="!bg-primaryOrange !text-primaryBeige"
                                                    onClick={(e) =>
                                                        handleSubmit(e, { oldPassword, newPassword })
                                                    }
                                                >
                                                    Modifier
                                                </Button>
                                            </CardBody>
                                        </Card>
                                    </Collapse>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </section>
            <Footer />
        </div>
    );
};

export default Profile;