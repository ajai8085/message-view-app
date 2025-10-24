import React from "react";

const Footer: React.FC = () => (
  <footer className="bg-secondary text-background py-4 mt-auto">
    <div className="container mx-auto text-center text-sm">
      © {new Date().getFullYear()} Aurora Frost. Built with ❄️ & Tailwind.
    </div>
  </footer>
);

export default Footer;
