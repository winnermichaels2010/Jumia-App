
import React, { useState } from 'react'
import { useNavigate } from "react-router";
import Signup from "../components/Signup";

function LoginPage() {
  const [inputEmail, setInputEmail] = useState("")
  const [inputPassword, setInputPassword] = useState("");
  let navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (inputPassword.length < 8) {
      alert("Password should be greater than 8 characters")
      return;
    }
    setTimeout(() => {
      navigate('/')
    }, 1000);
  }

  return (
    <div className="flex items-center justify-center min-h-screen shadow-xl">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
          Please Log in to your Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            value={inputEmail}
            onChange={(e) => setInputEmail(e.target.value)}
            type="email"
            required
            placeholder="Enter email"
            className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            type="password"
            placeholder="Enter password"
            className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <button
            type="submit"
            className="bg-orange-600 text-white font-semibold py-2 rounded-md hover:bg-orange-700 transition duration-300 cursor-pointer"
          >
            Login
          </button>
        </form>
        <Signup />
      </div>
    </div>
  );
}

export default LoginPage;
