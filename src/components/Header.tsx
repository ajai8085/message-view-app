import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <header className="bg-accent text-blue-300 shadow-md">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold tracking-wide">Aurora Frost</h1>
        <ul className="flex gap-6">
          {[
            { path: "/", name: "Home" },
            { path: "/about", name: "About" },
            { path: "/contact", name: "Contact" },
          ].map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`hover:text-amber-950 transition ${
                  pathname === link.path ? "underline text-amber-950" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
