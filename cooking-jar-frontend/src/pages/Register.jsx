import {
    Button,
    Card,
    CardBody,
    Input,
    Typography,
    Spinner
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useUserStore } from "../stores/userStore.js";
import { useAuthStore } from "../stores/authStore.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const register = useUserStore((state) => state.register);
    const user = useUserStore((state) => state.user);
    const setCredentials = useAuthStore((state) => state.setCredentials);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await register({ username, email, password });
            if (res) {
                setCredentials(res);
                toast.success("Inscription réussie, bienvenue !");
                navigate("/");
            } else {
                toast.error("Erreur lors de l'inscription");
            }
        } catch (error) {
            toast.error("Une erreur est survenue");
            console.log(error);
        } finally {
            setLoading(false); // Désactiver le loading à la fin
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
                                Création d'un compte
                            </Typography>

                            <div className="flex flex-col gap-1">
                                <label className="text-primaryBeige text-sm mb-1">
                                    Pseudo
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
                                    Email
                                </label>
                                <Input
                                    className="!bg-primaryBeige !border-0"
                                    size="lg"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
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
                                        Créer mon compte
                                    </Button>
                                    <Typography variant="small" className="flex justify-center text-primaryBeige">
                                        Déjà un compte ?{" "}
                                        <Typography
                                            as="a"
                                            href="/login"
                                            variant="small"
                                            className="ml-1 font-bold text-primaryBeige underline"
                                        >
                                            Se connecter
                                        </Typography>
                                    </Typography>
                                </>
                            )}
                        </CardBody>
                    </Card>

                    {/* Image à droite */}
                    <div className="hidden md:block w-96 h-full rounded-r-lg overflow-hidden shadow-2xl">
                        <img
                            src="/recettes/bagels_create_account.jpg"
                            alt="Image d'un bagel sur une assiette"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Register;