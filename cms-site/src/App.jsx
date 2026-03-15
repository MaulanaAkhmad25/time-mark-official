import "./App.css";
import Login from "./pages/Login";
import Product from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import { BrowserRouter, Routes, Route } from "react-router";
import EditProduct from "./pages/EditProduct";
import BaseLayout from "./pages/BaseLayout";
import UploadImage from "./pages/UploadImage";
import Categories from "./pages/Categories";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} index />
          <Route element={<BaseLayout />}>
            <Route path="/products" element={<Product />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/edit-product/:id" element={<EditProduct />} />
            <Route path="/upload-image/:id" element={<UploadImage />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/add-user" element={<AddUser />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
