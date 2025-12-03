import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

import { login } from "../services/operations/authAPI";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const { loading } = useSelector((state) => state.auth); // only loading now

  const handleOnChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "Email is invalid";

    if (!password) errors.password = "Password is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await dispatch(login(formData, navigate));
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Login successful!");
      navigate("/about");
    } else {
      toast.error("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="w-11/12 max-w-sm mx-auto mt-16">
      <div className="rounded-md border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white">
          🔒
        </div>
        <h1 className="text-center text-2xl font-semibold mb-2">Login</h1>

        <form onSubmit={handleOnSubmit} className="space-y-3">
          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email Address</label>
            <input
              className={`w-full border rounded px-3 py-2 text-sm ${
                formErrors.email ? "border-red-500" : "border-gray-300"
              }`}
              name="email"
              value={email}
              onChange={handleOnChange}
              autoComplete="email"
            />
            {formErrors.email && (
              <div className="mt-1 text-xs text-red-600">{formErrors.email}</div>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className={`w-full border rounded px-3 py-2 text-sm ${
                  formErrors.password ? "border-red-500" : "border-gray-300"
                }`}
                name="password"
                value={password}
                onChange={handleOnChange}
                autoComplete="current-password"
              />
              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>
            {formErrors.password && (
              <div className="mt-1 text-xs text-red-600">{formErrors.password}</div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Redirect */}
          <div className="text-center text-sm">
            <RouterLink to="/signup" className="text-blue-600 hover:underline">
              Don’t have an account? Sign Up
            </RouterLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
