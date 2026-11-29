import React, { useEffect } from "react";
import { useState } from "react";
import { userBaseUrl } from "../utils/axiosInstance.js";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [registerForm, setRegisterForm] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await userBaseUrl.post("/register", registerForm);
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (error) {
      if (!error.response.data.success) {
        toast.error(error.response.data.message);
      }
    }
  };

  const userAuth = JSON.parse(localStorage.getItem("userAuth"));

  useEffect(() => {
    if (userAuth?.isLogin) {
      navigate("/");
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Toaster />
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>

        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-400"
              name="FirstName"
              value={registerForm.FirstName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Enter last name"
              className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-400"
              name="LastName"
              value={registerForm.LastName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-400"
              name="Email"
              value={registerForm.Email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-400"
              name="Password"
              value={registerForm.Password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-green-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};
export default Signup;
