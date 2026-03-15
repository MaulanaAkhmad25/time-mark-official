import axios from "axios";
import { useState } from "react";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";
import { useNavigate } from "react-router";
import ProductForm from "../components/ProductForm";

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    categoryId: "",
    description: "",
    stock: 0,
    price: 0,
    imgUrl: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${baseUrl}/products`, form, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

      navigate("/products");

      Toastify({
        text: `Succeed add new product ${data.data.name}`,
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
          <h1 className="text-3xl font-bold">Add Product</h1>
        </div>
        <div>
          <ProductForm
            form={form}
            setForm={setForm}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}
