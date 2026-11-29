import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const userAuth = JSON.parse(localStorage.getItem("userAuth"));

  const navigate = useNavigate();

  useEffect(() => {
    if (!userAuth?.isLogin) {
      navigate("/login");
    }
  }, []);

  return children;
};

export default ProtectedRoute;