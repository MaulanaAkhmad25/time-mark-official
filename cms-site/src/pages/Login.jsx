import { useState } from "react";
import baseUrl from "../constant/baseUrl";
import axios from "axios";
import Toastify from "toastify-js";
import { Navigate, useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${baseUrl}/login`, {
        email,
        password,
      });

      localStorage.setItem("access_token", data.access_token);

      navigate("/products");
    } catch (error) {
      // console.log(error.response);
      Toastify({
        text: error.response.data.message,
        duration: 3000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "#FF0000",
        },
        onClick: function () {}, // Callback after click
      }).showToast();
    }
  }

  if (localStorage.access_token) {
    Toastify({
      text: "You already logged in",
      duration: 3000,
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "bottom", // `top` or `bottom`
      position: "right", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "#FF0000",
      },
      onClick: function () {}, // Callback after click
    }).showToast();
    return <Navigate to="/products" />;
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="max-w-xl py-6 px-8 h-125 mt-20 bg-white rounded shadow-2xl border-gray-800">
        <h1 className="text-3xl font-bold text-center mb-8">Login</h1>
        <form action="" className="w-100" onSubmit={handleLogin}>
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-gray-800 font-bold text-xl mb-1"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="example@mail.com"
              className="w-full text-lg border border-gray-300 py-2 pl-3 rounded mt-2 outline-none"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-gray-800 font-bold text-xl mb-1"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Your Password"
              className="w-full text-lg border border-gray-300 py-2 pl-3 rounded mt-2 outline-none"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="cursor-pointer py-3 px-6 block mt-10 bg-slate-500 text-white text-xl font-bold w-full text-center rounded">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
