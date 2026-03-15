import { Link } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import gifLoading from "../assets/loading.gif";
import Toastify from "toastify-js";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data } = await axios.get(`${baseUrl}/products`, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

      setProducts(data.data);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function formatRupiah(price) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(price);
  }

  async function handleDelete(id) {
    try {
      const { data } = await axios.delete(`${baseUrl}/products/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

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

      fetchProducts();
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
      <div className="ml-72 p-5">
        <div className="flex justify-between min-w-full mb-3">
          <h1 className="text-3xl font-semibold">Products</h1>
          <Link
            to="/add-product"
            className="flex border border-white px-5 py-2 rounded-full bg-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-5 mr-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            Add Product
          </Link>
        </div>

        {loading ? (
          <>
            <div className="flex justify-center items-center h-screen">
              <img src={gifLoading} alt="" />
            </div>
          </>
        ) : (
          <div className="flex flex-col">
            <div className="sm:-mx-6 lg:-mx-8">
              <div className="py-2 inline-block min-w-full sm:px-6 lg:px-8">
                <div className="overflow-hidden">
                  <table className="min-w-full">
                    <thead className="border-y">
                      <tr>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          #
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          Name
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left w-45"
                        >
                          Image
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          Description
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          Stock
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          Price
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        >
                          Author
                        </th>
                        <th
                          scope="col"
                          className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                        ></th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product, index) => {
                        return (
                          <tr
                            key={product.id}
                            className="bg-white border-b border-slate-200"
                          >
                            <td className="px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">
                              {index + 1}
                            </td>
                            <td className="text-md text-gray-900 font-semibold uppercase px-6 py-4 whitespace-nowrap">
                              {product.name}
                            </td>
                            <td className="text-md text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                              <img src={product.imgUrl} alt={product.name} />
                            </td>
                            <td className="text-md text-gray-900 font-light px-6 py-4 text-wrap">
                              {product.description}
                            </td>
                            <td className="text-md text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                              {product.stock}
                            </td>
                            <td className="text-md font-semibold text-gray-900 px-6 py-4 whitespace-nowrap">
                              {formatRupiah(product.price)}
                            </td>
                            <td className="text-md text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                              {product.User.email}
                            </td>
                            <td className="text-md text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                              <div className="flex gap-5">
                                <Link to={`/upload-image/${product.id}`}>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-5 text-green-400 hover:text-green-700"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                                    />
                                  </svg>
                                </Link>
                                <Link to={`/edit-product/${product.id}`}>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-5 text-blue-400 hover:text-blue-700"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                                    />
                                  </svg>
                                </Link>
                                <a onClick={() => handleDelete(product.id)}>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-5 text-red-400 hover:text-red-700"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                                    />
                                  </svg>
                                </a>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
