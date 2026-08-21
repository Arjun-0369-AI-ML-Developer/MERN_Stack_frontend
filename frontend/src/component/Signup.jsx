
import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // =========================
  // HANDLE SIGNUP
  // =========================
  const handleSignup = async () => {
    try {
      setError("");

      // Basic validation
      if (!name || !email || !password) {
        setError("Please fill all fields");
        return;
      }

      const res = await axios.post(
        BASE_URL + "/signup",
        {
          name,
          emailId: email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Signup response:", res.data);

      // Store user in Redux
      dispatch(addUser(res.data.user));

      // Redirect to home page
      navigate("/");

    } catch (err) {
      console.error("Signup Error:", err);

      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        "Something went wrong"
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-orange-50 p-4">
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* =========================
            LEFT SIDE
        ========================= */}
        <div className="hidden md:flex md:w-1/2 relative bg-gradient-to-br from-orange-400 to-red-500">
          <img
            src="/signup1.png"
            alt="signup"
            className="w-full h-full object-contain p-5"
          />
        </div>

        {/* =========================
            RIGHT SIDE
        ========================= */}
        <div className="flex w-full md:w-1/2 items-center justify-center p-8">
          <div className="w-full max-w-sm">

            <h2 className="text-2xl font-bold mb-6 text-orange-600 text-center">
              Create an Account
            </h2>

            {/* =========================
                FULL NAME
            ========================= */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-orange-600">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 bg-gray-50 focus:border-orange-500 focus:outline-none"
                placeholder="Enter your full name"
              />
            </div>

            {/* =========================
                EMAIL
            ========================= */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-orange-600">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 bg-gray-50 focus:border-orange-500 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>

            {/* =========================
                PASSWORD
            ========================= */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-orange-600">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 bg-gray-50 focus:border-orange-500 focus:outline-none"
                placeholder="Enter your password"
              />
            </div>

            {/* =========================
                ERROR
            ========================= */}
            {error && (
              <p className="text-red-500 text-sm mb-2">
                {error}
              </p>
            )}

            {/* =========================
                SIGNUP BUTTON
            ========================= */}
            <button
              type="button"
              onClick={handleSignup}
              className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-md font-semibold hover:opacity-90"
            >
              Sign Up
            </button>

            {/* =========================
                LOGIN LINK
            ========================= */}
            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}

              <Link
                to="/login"
                className="text-orange-500 hover:underline font-medium"
              >
                Log in
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;

