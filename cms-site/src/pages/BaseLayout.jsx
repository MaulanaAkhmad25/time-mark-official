import { Navigate, Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Toastify from "toastify-js";

export default function BaseLayout() {
  if (!localStorage.access_token) {
    Toastify({
      text: "Please login first",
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
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Sidebar />
      <Outlet />
    </>
  );
}
