import React, { useEffect, useState } from "react";
import {
    Button, Card, CardBody, CardFooter, CardHeader, Typography, Input, Spinner,
} from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore.js";
import { useUserStore } from "../stores/userStore.js";
import { toast } from "react-toastify";

const Login = () => {
    // Création des states pour inputs du formulaire
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Imports des states et méthodes du authstore
    const userInfo = useAuthStore((state) => state.userInfo); // Import de Zustand
    const setCredentials = useAuthStore((state) => state.setCredentials);

    // import des states et méthodes de userStore
    const user = useUserStore((state) => state.user);
    const message = useUserStore((state) => state.message);
    const loading = useUserStore((state) => state.userLoading);
    const login = useUserStore((state) => state.login);

    // import de méthode de navigation de react
    const navigate = useNavigate();

    // Si on a déjà un utilisateur connecté, on le redirige vers la Home
    useEffect(() => {
        if (userInfo) {
            navigate("/");
        }
    }, [navigate, userInfo]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // login renvoie maintenant les données utilisateur OU null
            const result = await login({ username, password });

            if (result) {
                // si le backend a répondu OK, on stocke dans le authStore
                setCredentials(result);
                toast.success("Connexion réussie !");
                navigate("/");
            } else {
                // si result est null, on affiche le message d'erreur
                toast.dismiss(); // empêche de spammer les notifs en cliquant
                toast.error(message?.message || "Erreur de connexion");
                setUsername(""); // Permet de vider les champs
                setPassword("");
            }
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <div className="min-h-screen bg-primaryBeige">
            <section className="min-h-screen flex flex-col items-center justify-center px-4">
                <Typography variant="h1" className="text-primaryBrown font-bold mb-8">
                    The Cooking Jar
                </Typography>
                <div className="flex flex-row items-stretch gap-0 h-[600px]">
                    {/* Formulaire à gauche */}
                    <Card className="w-full md:w-96 h-full rounded-r-none shadow-2xl">
                        <CardBody className="flex flex-col justify-center gap-6 !bg-primaryBrown p-8 h-full">
                            <Typography variant="h3" className="text-primaryBeige mb-2">
                                Se connecter
                            </Typography>

                            <div className="flex flex-col gap-1">
                                <label className="text-primaryBeige text-sm mb-1">
                                    Nom d'utilisateur
                                </label>
                                <Input
                                    className="!bg-primaryBeige !border-0"
                                    size="lg"
                                    name="username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-primaryBeige text-sm mb-1">
                                    Mot de passe
                                </label>
                                <Input
                                    className="!bg-primaryBeige !border-0"
                                    size="lg"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            {loading ? (
                                <div className="flex justify-center">
                                    <Spinner className="h-8 w-8" />
                                </div>
                            ) : (
                                <>
                                    <Button
                                        fullWidth
                                        className="!bg-primaryOrange !text-primaryBeige hover:!bg-primaryOrange/90 shadow-lg hover:shadow-xl transition-all mt-2"
                                        onClick={handleSubmit}
                                    >
                                        Se connecter
                                    </Button>
                                    <Typography variant="small" className="flex justify-center text-primaryBeige">
                                        Pas encore de compte ?{" "}
                                        <Typography
                                            as="a"
                                            href="/register"
                                            variant="small"
                                            className="ml-1 font-bold text-primaryBeige underline"
                                        >
                                            M'inscrire
                                        </Typography>
                                    </Typography>
                                </>
                            )}
                        </CardBody>
                    </Card>

                    {/* Image à droite */}
                    <div className="hidden md:block w-96 h-full rounded-r-lg overflow-hidden shadow-2xl">
                        <img
                            src="/recettes/bagels_login.jpg"
                            alt="Image d'un bagel sur une assiette"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;