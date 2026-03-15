import { Link } from "react-router";

export default function Card({ product }) {
  function formatRupiah(price) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(price);
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden group">
        <div className="relative">
          <img
            src={product.imgUrl}
            alt={product.name}
            className="w-full h-60 object-cover group-hover:scale-105 transition-transform"
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mb-2 line-clamp-2">
            {product.description}
          </p>
          <div className="flex justify-between items-center mt-4">
            <span className="text-lg font-semibold text-green-600">
              {formatRupiah(product.price)}
            </span>
            <Link
              to={`/product/${product.id}`}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
            >
              Detail
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
