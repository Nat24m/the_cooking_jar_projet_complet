import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore.js";

const RequireAuth = ({ children }) => {
    const userInfo = useAuthStore((state) => state.userInfo);

    if (!userInfo) {
        // pas connecté → redirection login
        return <Navigate to="/login" replace />;
    }

    // connecté → autoriser l'accès
    return children;
};

export default RequireAuth;
