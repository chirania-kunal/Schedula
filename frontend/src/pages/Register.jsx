import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

import { signUp } from "../services/operations/authAPI";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { firstName, lastName, email, password, confirmPassword } = formData;
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { error, loading } = useSelector((state) => state.auth);

  const handleOnChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!firstName) errors.firstName = "First name is required";
    if (!lastName) errors.lastName = "Last name is required";
    if (!email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "Email is invalid";
    if (!password) errors.password = "Password is required";
    else if (password.length < 6)
      errors.password = "Password must be at least 6 characters";
    if (password !== confirmPassword)
      errors.confirmPassword = "Passwords do not match";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await dispatch(signUp(formData,navigate));
    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Registration successful!");
      navigate("/about");
    } else {
      toast.error("Registration failed. Please try again.");
      navigate("/signup");
    }
  };

  return (
    <div className="w-11/12 max-w-sm mx-auto mt-16">
      <div className="rounded-md border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white">
          👤
        </div>
        <h1 className="text-center text-2xl font-semibold mb-2">Sign up</h1>

        {error && (
          <div className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleOnSubmit} className="space-y-3">
          {/* First Name */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">First Name</label>
            <input
              className={`w-full border rounded px-3 py-2 text-sm ${
                formErrors.firstName ? "border-red-500" : "border-gray-300"
              }`}
              name="firstName"
              value={firstName}
              onChange={handleOnChange}
              autoComplete="given-name"
              autoFocus
            />
            {formErrors.firstName && (
              <div className="mt-1 text-xs text-red-600">{formErrors.firstName}</div>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">Last Name</label>
            <input
              className={`w-full border rounded px-3 py-2 text-sm ${
                formErrors.lastName ? "border-red-500" : "border-gray-300"
              }`}
              name="lastName"
              value={lastName}
              onChange={handleOnChange}
              autoComplete="family-name"
            />
            {formErrors.lastName && (
              <div className="mt-1 text-xs text-red-600">{formErrors.lastName}</div>
            )}
          </div>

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
                autoComplete="new-password"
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

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className={`w-full border rounded px-3 py-2 text-sm ${
                  formErrors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
                name="confirmPassword"
                value={confirmPassword}
                onChange={handleOnChange}
              />
              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>
            {formErrors.confirmPassword && (
              <div className="mt-1 text-xs text-red-600">{formErrors.confirmPassword}</div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded"
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>

          {/* Redirect */}
          <div className="text-center text-sm">
            <RouterLink to="/login" className="text-blue-600 hover:underline">
              Already have an account? Sign In
            </RouterLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
