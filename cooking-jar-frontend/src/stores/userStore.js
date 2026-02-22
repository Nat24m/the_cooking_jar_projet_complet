// Import des librairies
import axios from "axios"
import {create} from "zustand"

// On configure axios pour qu'il accepte les "credentials" (token, mdp, email)
axios.defaults.withCredentials = true

// On créé notre store
export const useUserStore = create((set) => ({
    // Déclaration et initialisation des states du store
    user: null, // Utilisé pour stocker les données de l'utilisateur qui viennent du backend
    message: "", // Utilisé pour afficher les messages d'erreur ou de succès
    userLoading: false, // utilisé pour activer ou désactiver un loader

    // Pour loguer un utilisateur en backend
    login: async (data) => {
        set((state) => ({userLoading: !state.userLoading})) // 1. J'initialise mon Loader
        try{ // Ce que l'on fait si on réussit à se connecter
            const response = await axios.post("http://localhost:5000/api/user/login", data) // 2. J'appelle mon serveur
            set(() => ({user: response.data})) // 3. Je stocke les données de l'utilisateur qui viennent du backend dans mon state "user"
            return response.data // ← Retourne les données en cas de succès

        } catch (error){ // Ce qu'on fait si l'on ne réussit pas à se connecter
            set(() => ({message: error.response.data}))
            return null // ← Retourne null en cas d'erreur

        } finally{ // Ce qu'on fait après avoir réussi ou non à se connecter
            set((state) => ({userLoading: !state.userLoading})) // 4. J'arrête mon Loader
        }
    },

    // Ce logout est utilisé pour kill le cookie Json web token
    userLogout: async (data) => {
        set((state) => ({userLoading: !state.userLoading})) // 1. J'initialise mon Loader
        const response = await axios.post("http://localhost:5000/api/user/logout", data) // 2. J'appelle mon serveur
        set(() => ({message: response.data})) // 3. Je stocke les données de l'utilisateur qui viennent du backend dans mon state "user"
        set((state) => ({userLoading: !state.userLoading})) // 4. J'arrête mon Loader
    },


    // pour enregistrer un utilisateur en backend (register)
    register: async (data) => {
        set((state) => ({userLoading: !state.userLoading}))
        try {
            const response = await axios.post("http://localhost:5000/api/user/register", data)
            set(() => ({user: response.data}))
            return response.data
        } catch (error) {
            set(() => ({message: error.response?.data}))
            return null
        } finally {
            set((state) => ({userLoading: !state.userLoading})) // 4. J'arrête mon Loader
        }
    },

    // Pour modifier les informations de l'utilisateur depuis la page profil
    updateUser: async (data) => {
        set((state) => ({userLoading: !state.userLoading}))
        try {
            const response = await axios.put("http://localhost:5000/api/user/profile", data)
            set(() => ({user: response.data}))
            return response.data
        } catch (error) {
            set(() => ({message: error.response?.data}))
            return null
        } finally {
            set((state) => ({userLoading: !state.userLoading})) // 4. J'arrête mon Loader
        }
    }

}))