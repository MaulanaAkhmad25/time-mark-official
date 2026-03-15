import { useEffect, useState } from "react";
import baseUrl from "../constant/baseUrl";
import axios from "axios";
import Card from "../components/Card";
import gifLoading from "../assets/loading.gif";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);
  const pagination = generatePage();

  function generatePage() {
    let result = [];
    for (let i = 1; i <= totalPage; i++) {
      result.push(i);
    }

    return result;
  }

  function handlePrev() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setPage(page - 1);
    }
  }

  function handleNext() {
    if (currentPage < totalPage) {
      setCurrentPage(currentPage + 1);
      setPage(page + 1);
    }
  }

  async function fetchCategories() {
    try {
      const { data } = await axios.get(`${baseUrl}/pub/categories`);

      setCategories(data.data);
    } catch (error) {
      console.log(error.response);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data } = await axios.get(`${baseUrl}/pub`, {
        params: {
          page: page,
          category: category,
          name: search,
          sort: sort,
        },
      });

      setProducts(data.data);
      setTotalPage(data.metaData.totalPage);
      setCurrentPage(data.metaData.currentPage);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [page, category, search, sort]);

  function changeCategory(e) {
    setCategory(e.target.value);
  }

  return (
    <>
      {/* Main Product Showcase Section */}
      <section className="bg-gray-50 min-h-screen py-16 px-6">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Jam Tangan Branded untuk Setiap Gaya
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Dari klasik hingga modern, temukan jam tangan original dari brand
            ternama dunia yang siap melengkapi penampilan Anda setiap hari
          </p>
          <div className="mt-6">
            <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800">
              Shop Now
            </button>
          </div>
        </div>
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            value=""
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full cursor-pointer hover:bg-gray-300"
            onClick={changeCategory}
          >
            All
          </button>
          {categories.map((category) => {
            return (
              <button
                key={category.id}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full cursor-pointer hover:bg-gray-300"
                value={category.id}
                onClick={changeCategory}
              >
                {category.name}
              </button>
            );
          })}
        </div>
        <div className="flex w-8/10 px-23 ml-50 mb-10 gap-50 justify-between items-center">
          <form className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 "
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>
            <input
              type="text"
              id="search-product"
              className="block w-full p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500      "
              placeholder="Search..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
          <div>
            <select
              name="sort"
              id="sort"
              className="w-auto"
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort</option>
              <option value="name">A-Z</option>
              <option value="-name">Z-A</option>
              <option value="price">Harga Terendah</option>
              <option value="-price">Harga Tertinggi</option>
            </select>
          </div>
        </div>
        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-auto">
            <img src={gifLoading} alt="" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Product Card */}

            {products.map((product) => {
              return <Card product={product} key={product.id} />;
            })}
          </div>
        )}
        <div className="flex items-center w-auto justify-center mt-10">
          <button
            className={
              currentPage === 1
                ? "w-12.5 p-4 border border-black text-base rounded-l-xl  text-white  bg-slate-600"
                : "w-12.5 p-4 border text-base rounded-l-xl text-gray-600 bg-white hover:bg-gray-100"
            }
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            <svg
              width={9}
              fill="currentColor"
              height={8}
              className=""
              viewBox="0 0 1792 1792"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M1427 301l-531 531 531 531q19 19 19 45t-19 45l-166 166q-19 19-45 19t-45-19l-742-742q-19-19-19-45t19-45l742-742q19-19 45-19t45 19l166 166q19 19 19 45t-19 45z"></path>
            </svg>
          </button>
          {pagination.map((page, index) => {
            return (
              <button
                key={index}
                className={
                  page === currentPage
                    ? "w-12.5 px-4 py-2 border border-black text-base text-white  bg-slate-600 "
                    : "w-12.5 px-4 py-2 border text-base text-gray-600 bg-white hover:bg-gray-100"
                }
                onClick={() => {
                  setCurrentPage(page);
                  setPage(page);
                }}
              >
                {page}
              </button>
            );
          })}

          <button
            className={
              currentPage === totalPage
                ? "w-12.5 p-4 border border-black text-base rounded-r-xl  text-white  bg-slate-600 "
                : "w-12.5 p-4 border-t border-b border-r text-base rounded-r-xl text-gray-600 bg-white hover:bg-gray-100"
            }
            onClick={handleNext}
            disabled={currentPage === totalPage}
          >
            <svg
              width={9}
              fill="currentColor"
              height={8}
              className=""
              viewBox="0 0 1792 1792"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M1363 877l-742 742q-19 19-45 19t-45-19l-166-166q-19-19-19-45t19-45l531-531-531-531q-19-19-19-45t19-45l166-166q19-19 45-19t45 19l742 742q19 19 19 45t-19 45z"></path>
            </svg>
          </button>
        </div>
      </section>
    </>
  );
}
