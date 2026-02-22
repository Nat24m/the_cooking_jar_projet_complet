import React from 'react';
import {Link} from "react-router-dom";

const ErrorPage = () => {
    return (
        <main className="Missing">
            <h2> Page non trouvée</h2>
            <p>
                <button className="backButton">
                    <Link to="/" style={{textDecoration:"none", color: "white"}}>
                        Retourner à l'accueil
                    </Link>
                </button>
            </p>

        </main>
    );
};

export default ErrorPage;