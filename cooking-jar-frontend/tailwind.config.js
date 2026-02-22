const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        fontFamily: {
            sans: ["Roboto", "sans-serif"],
        },
        extend: {
            colors: {
                primaryBrown: "#903E1F",   // brun
                primaryOrange: "#E07425",    // orange foncé
                secondOrange: "#FFC129",      // orange plus clair
                primaryBeige: "#FFF38E"        // jaune / beige délavé
            },
        },
    },
    plugins: [],
});
