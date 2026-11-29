import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { MdClose, MdMenu } from "react-icons/md";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userAuth");
    toast.success("User logout successfully !!");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-gray-200 px-4 sm:px-6 lg:px-8">
      <div className="flex min-h-15 items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-amber-500">LOGO</h1>
        </div>

        <div className="hidden h-15 md:block">
          <ul className="flex h-full list-none items-center gap-6 font-medium text-zinc-800">
            <li className="cursor-pointer transition-colors hover:text-gray-500">HOME</li>
            <li className="cursor-pointer transition-colors hover:text-gray-500">ABOUT</li>
            <li className="cursor-pointer transition-colors hover:text-gray-500">CONTACT</li>
          </ul>
        </div>

        <button
          type="button"
          className="hidden cursor-pointer rounded bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 md:inline-flex"
          onClick={handleLogout}
        >
          Logout
        </button>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded text-2xl text-zinc-800 transition-colors hover:bg-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 md:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-gray-300 py-2 md:hidden">
          <ul className="flex list-none flex-col gap-1 font-medium text-zinc-800">
            <li>
              <button type="button" className="w-full rounded px-3 py-2 text-left transition-colors hover:bg-gray-300" onClick={() => setIsMenuOpen(false)}>HOME</button>
            </li>
            <li>
              <button type="button" className="w-full rounded px-3 py-2 text-left transition-colors hover:bg-gray-300" onClick={() => setIsMenuOpen(false)}>ABOUT</button>
            </li>
            <li>
              <button type="button" className="w-full rounded px-3 py-2 text-left transition-colors hover:bg-gray-300" onClick={() => setIsMenuOpen(false)}>CONTACT</button>
            </li>
          </ul>
          <button
            type="button"
            className="mt-2 w-full cursor-pointer rounded bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
