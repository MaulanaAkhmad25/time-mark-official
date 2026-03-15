import axios from "axios";
import { useState } from "react";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";
import { useNavigate } from "react-router";
import Button from "../components/Button";

export default function AddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
  });

  function handleChange(fieldName, value) {
    setForm((oldValue) => {
      return {
        ...oldValue,
        [fieldName]: value,
      };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${baseUrl}/add-user`, form, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

      navigate("/products");

      Toastify({
        text: data.message,
        duration: 3000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "linear-gradient(to right, #00b09b, #96c93d)",
        },
        onClick: function () {}, // Callback after click
      }).showToast();
    } catch (error) {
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

  return (
    <div>
      <div className="ml-72 p-5 flex flex-col gap-10">
        <div className="border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-bold">Add User</h1>
        </div>
        <div>
          <form className="w-1/2" onSubmit={(e) => handleSubmit(e)}>
            <div className="mb-3">
              <label htmlFor="username" className="block text-lg mb-1">
                Name <span className="text-red-500 font-bold">*</span>
              </label>
              <input
                type="text"
                name="username"
                id="username"
                placeholder="Enter username"
                className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
                onChange={(e) => handleChange("username", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="block text-lg mb-1">
                Email <span className="text-red-500 font-bold">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter email address"
                className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="block text-lg mb-1">
                Password <span className="text-red-500 font-bold">*</span>
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter password"
                className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
                onChange={(e) => handleChange("password", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="phoneNumber" className="block text-lg mb-1">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                id="phoneNumber"
                placeholder="Enter phone number (optional)"
                className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="block text-lg mb-1">
                Address
              </label>
              <input
                type="text"
                name="address"
                id="address"
                placeholder="Enter address (optional)"
                className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
                onChange={(e) => handleChange("address", e.target.value)}
              />
            </div>

            <div className="flex gap-10 mt-15">
              <Button
                onClick={() => navigate("/products")}
                text={"Cancel"}
                className={"w-1/2 hover:underline"}
              />
              <Button
                type={"submit"}
                text={"Submit"}
                className={"bg-sky-800 text-white hover:bg-sky-950 w-1/2"}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
