import React from 'react';
import {Navbar, Typography} from "@material-tailwind/react";
import NavList from './NavList.jsx';

const Navigation = () => {
    return (
        <Navbar className="w-full !max-w-full sticky top-0 z-10 !bg-primaryBrown">
            <div className="mx-auto max-w-screen-xl px-6 py-3 flex items-center justify-between text-primaryBeige">
                <a href="/" className="cursor-pointer">
                    <img
                        src="/recettes/logo_version_alternative.png"
                        alt="The Cooking Jar"
                        className="h-24 w-auto"
                    />
                </a>

                <NavList/>
            </div>
        </Navbar>
    );
};

export default Navigation;