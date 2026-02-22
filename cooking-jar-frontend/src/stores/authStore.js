import {create} from "zustand"

export const useAuthStore = create((set) => ({
    // On crée un state pour stocker notre utilisateur dans le localStorage
    userInfo : localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null,

    // Quand l'utilisateur se logue, on enregistre ses infos dans le localStorage
    setCredentials:(data) => {
        set(() => ({userInfo: data}))
        localStorage.setItem("userInfo", JSON.stringify(data))
    },

    // Quand l'utilisateur se déconnecte, on supprime les infos du localStorage et du state
    // Ce logout est utilisé pour supprimer le localstorage
    logout: () => {
        set(() => ({userInfo:null}))
        localStorage.removeItem(("userInfo")) // On fait remove item pour supprimer seulement userInfo et pas tout le localstorage
    }


}))