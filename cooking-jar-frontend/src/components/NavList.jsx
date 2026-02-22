import React from 'react';
import { Typography, Button } from "@material-tailwind/react";
import { useAuthStore } from "../stores/authStore.js";
import { useUserStore } from "../stores/userStore.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const NavList = () => {

    const userInfo = useAuthStore((state) => state.userInfo);
    const logoutLocalStorage = useAuthStore((state) => state.logout);
    const logout = useUserStore((state) => state.userLogout);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            logoutLocalStorage();
            toast.success("Déconnexion réussie !");
            navigate("/");
        } catch (e) {
            toast.error("Erreur lors de la déconnexion");
            console.log(e);
        }
    };

    return (
        <ul className="flex flex-row items-center gap-6">

            {/* ===== Section utilisateur non connecté ou non inscrit  : Toujours visible ===== */}
            <Typography
                as="a"
                href="/"
                variant="small"
                color="primaryBeige"
                className="p-1 font-medium cursor-pointer"
            >
                Accueil
            </Typography>

            <Typography
                as="a"
                href="/recherche"
                variant="small"
                color="primaryBeige"
                className="p-1 font-medium cursor-pointer"
            >
                Chercher une recette
            </Typography>

            {/* ===== SECTION UTILISATEUR CONNECTÉ UNIQUEMENT ===== */}
            {userInfo && (
                <>
                    <Typography
                        as="a"
                        href="/recipes/new"
                        variant="small"
                        color="primaryBeige"
                        className="p-1 font-medium cursor-pointer"
                    >
                        Nouvelle recette
                    </Typography>

                    <Typography
                        as="a"
                        href="/favoris"
                        variant="small"
                        color="primaryBeige"
                        className="p-1 font-medium cursor-pointer"
                    >
                        Favoris
                    </Typography>

                    <Typography
                        as="a"
                        href="/profile"
                        variant="small"
                        color="primaryBeige"
                        className="p-1 font-medium cursor-pointer"
                    >
                        Profil
                    </Typography>
                </>
            )}

            {/* ===== SECTION AUTHENTIFICATION ===== */}
            {userInfo ? (
                <Button
                    variant="text"
                    size="sm"
                    className="!text-primaryBeige"
                    onClick={handleLogout}
                >
                    Déconnexion
                </Button>
            ) : (
                <>
                    <Button variant="text" size="sm" className="!text-primaryBeige">
                        <a href="/register">Inscription</a>
                    </Button>
                    <Button variant="text" size="sm" className="!text-primaryBeige">
                        <a href="/login">Connexion</a>
                    </Button>
                </>
            )}

        </ul>
    );
};

export default NavList;
