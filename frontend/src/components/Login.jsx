import React, { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { userBaseUrl } from "../utils/axiosInstance";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const [loignForm, setLoginForm] = useState({
    Email: "",
    Password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await userBaseUrl.post("/login", loignForm);

      const authData = {
        isLogin: true,
        token: response?.data?.token
      }

      toast.success(response.data.message);

      if (response?.data?.success) {
        localStorage.setItem('userAuth', JSON.stringify(authData))
        navigate("/");
      }
    } catch (error) {
      console.log("login-err", error);

      if (error.response.data.success) {
        toast.error(error.response.data.message);
      }
    }
  };

  const userAuth = JSON.parse(localStorage.getItem("userAuth"));

  useEffect(() => {
    if (userAuth?.isLogin) {
        navigate("/")
    }
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-8 sm:px-6">
      <Toaster />
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lg sm:p-8">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">Login</h2>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              name="Email"
              value={loignForm.Email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-gray-700">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              name="Password"
              value={loignForm.Password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-800"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <NavLink to="/register" className="font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline">
            Sign Up
          </NavLink>
        </p>
      </div>
    </div>
  );
};
export default Login;