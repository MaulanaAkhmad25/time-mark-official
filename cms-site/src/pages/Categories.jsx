import { useEffect, useState } from "react";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import gifLoading from "../assets/loading.gif";
export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchCategories() {
    try {
      setLoading(true);
      const { data } = await axios.get(`${baseUrl}/categories`, {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      });

      setCategories(data.data);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="ml-72 p-5">
      <div className="flex justify-between min-w-full mb-3">
        <h1 className="text-3xl font-semibold">Categories</h1>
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
                        className="text-md font-medium text-gray-900 px-6 py-4 text-left w-37.5"
                        // width="150px"
                      >
                        #
                      </th>
                      <th
                        scope="col"
                        className="text-md font-medium text-gray-900 px-6 py-4 text-left"
                      >
                        Name
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category, index) => {
                      return (
                        <tr
                          key={category.id}
                          className="bg-white border-b border-slate-200"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-md font-medium text-gray-900">
                            {index + 1}
                          </td>
                          <td className="text-md text-gray-900 font-semibold uppercase px-6 py-4 whitespace-nowrap">
                            {category.name}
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
  );
}
