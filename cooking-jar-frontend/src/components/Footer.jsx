import { Typography } from "@material-tailwind/react";

const Footer = () => {
    return (
        <footer className="mt-20 text-center">
            <Typography
                variant="small"
                className="text-primaryBrown font-medium"
            >
                © 2025 Nataliya Gremaud &nbsp;&nbsp;
                IG : thecookingjar &nbsp;&nbsp;
                FB: thecookingjar
            </Typography>
        </footer>
    );
};

export default Footer;