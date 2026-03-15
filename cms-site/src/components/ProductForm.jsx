import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import baseUrl from "../constant/baseUrl";
import Button from "./Button";

export default function ProductForm({ form, setForm, handleSubmit }) {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  async function fetchCategories() {
    try {
      const { data } = await axios.get(`${baseUrl}/categories`, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

      setCategories(data.data);
    } catch (error) {
      console.log(error.response);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  function handleChange(fieldName, value) {
    setForm((oldValue) => {
      return {
        ...oldValue,
        [fieldName]: value,
      };
    });
  }

  return (
    <>
      <form className="w-1/2" onSubmit={(e) => handleSubmit(e)}>
        <div className="mb-3">
          <label htmlFor="name" className="block text-lg mb-1">
            Name <span className="text-red-500 font-bold">*</span>
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter product name"
            className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="category" className="block text-lg mb-1">
            Category <span className="text-red-500 font-bold">*</span>
          </label>
          <select
            name="categoryId"
            id="category"
            className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
            value={form.categoryId}
            onChange={(e) => handleChange("categoryId", +e.target.value)}
          >
            <option className="text-lg" value="" disabled>
              -- Select Category --
            </option>
            {categories.map((category) => {
              return (
                <option
                  key={category.id}
                  value={category.id}
                  className="text-lg"
                >
                  {category.name}
                </option>
              );
            })}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="block text-lg mb-1">
            Description <span className="text-red-500 font-bold">*</span>
          </label>
          <input
            type="text"
            name="description"
            id="description"
            placeholder="Enter product description"
            className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
        <div className="flex gap-10">
          <div className="mb-3 w-1/2">
            <label htmlFor="stock" className="block text-lg mb-1">
              Stock <span className="text-red-500 font-bold">*</span>
            </label>
            <input
              type="number"
              name="stock"
              id="stock"
              placeholder="Enter product stock"
              min={0}
              className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
              value={form.stock}
              onChange={(e) => handleChange("stock", e.target.value)}
            />
          </div>
          <div className="mb-3 w-1/2">
            <label htmlFor="price" className="block text-lg mb-1">
              Price <span className="text-red-500 font-bold">*</span>
            </label>
            <input
              type="number"
              name="price"
              id="price"
              placeholder="Enter product price"
              min={0}
              className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="imgUrl" className="block text-lg mb-1">
            Image
          </label>
          <input
            type="text"
            name="imgUrl"
            id="imgUrl"
            placeholder="Enter product image url"
            className="border border-gray-300 py-3 pl-3 w-full text-lg rounded-md outline-none"
            value={form.imgUrl}
            onChange={(e) => handleChange("imgUrl", e.target.value)}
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
    </>
  );
}
