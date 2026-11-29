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
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8 sm:px-6">
      <Toaster />
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lg sm:p-8">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">Sign Up</h2>

        <form className="space-y-5" onSubmit={handleSignup}>
          <div>
            <label htmlFor="register-first-name" className="mb-1.5 block text-sm font-medium text-gray-700">First Name</label>
            <input
              id="register-first-name"
              type="text"
              placeholder="Enter your first name"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              name="FirstName"
              value={registerForm.FirstName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="register-last-name" className="mb-1.5 block text-sm font-medium text-gray-700">Last Name</label>
            <input
              id="register-last-name"
              type="text"
              placeholder="Enter last name"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              name="LastName"
              value={registerForm.LastName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              name="Email"
              value={registerForm.Email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium text-gray-700">Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Enter Your Password"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              name="Password"
              value={registerForm.Password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 active:bg-green-800"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="font-medium text-green-600 transition-colors hover:text-green-700 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};
export default Signup;
