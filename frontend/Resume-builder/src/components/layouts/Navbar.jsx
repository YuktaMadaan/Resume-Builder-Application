import React from "react";
import ProfileInfoCard from "../Cards/ProfileInfoCard";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-gradient-to-r from-purple-50 via-purple-100 to-purple-200 border-b border-purple-300/40 shadow-md backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/dashboard" className="group">
          <h2 className="text-xl md:text-2xl font-semibold text-purple-700 tracking-wide transition-all duration-300 group-hover:text-purple-900 group-hover:scale-105">
            Resume Builder
          </h2>
        </Link>

        {/* Profile Section */}
        <div className="flex items-center space-x-4">
          <ProfileInfoCard />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
