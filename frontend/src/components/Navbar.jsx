import React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("userAuth");
    toast.success("User logout successfully !!")
    navigate("/login");
  };

  return (
    <div className="w-full px-8 flex justify-between h-15 items-center bg-gray-200">

      <div className="w-[10%] h-full flex items-center">
        <h1 className="font-bold text-2xl text-amber-500">LOGO</h1>
      </div>

      <div className="h-full">
        <ul className="w-full h-full flex gap-6 list-none items-center justify text-zinc-800 font-medium">
          <li className="cursor-pointer hover:text-gray-500">HOME</li>
          <li className="cursor-pointer hover:text-gray-500">ABOUT</li>
          <li className="cursor-pointer hover:text-gray-500">CONTACT</li>
        </ul>
      </div>

   
      <button className="py-1 px-4 bg-orange-500 rounded text-white cursor-pointer hover:bg-red-500 transition-all" onClick={handleLogout}>
        Logout
      </button>
    

    </div>
  );
};

export default Navbar;
