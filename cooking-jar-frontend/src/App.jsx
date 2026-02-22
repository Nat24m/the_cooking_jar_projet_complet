import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Favorites from "./pages/Favorites.jsx";
import NewRecipe from "./pages/NewRecipe.jsx";
import EditRecipe from "./pages/EditRecipe.jsx";
import RecipeDetails from "./pages/RecipeDetails.jsx";
import Search from "./pages/Search.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import Navigation from "./components/Navigation.jsx";

function App() {
    return (
        <>
            <ToastContainer position="bottom-right" autoClose={3000} />
            <Navigation />
            <Routes>
                {/* Routes publiques */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/recherche" element={<Search />} />
                <Route path="/recipes/:id" element={<RecipeDetails />} />

                {/* Routes protégées */}
                <Route
                    path="/recipes/new"
                    element={
                        <RequireAuth>
                            <NewRecipe />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/recipes/:id/edit"
                    element={
                        <RequireAuth>
                            <EditRecipe />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/favoris"
                    element={
                        <RequireAuth>
                            <Favorites />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/profile"
                    element={
                        <RequireAuth>
                            <Profile />
                        </RequireAuth>
                    }
                />
            </Routes>
        </>
    );
}

export default App;