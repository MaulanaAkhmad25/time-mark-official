import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import BaseLayout from "./pages/BaseLayout";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<Home />} index />
          </Route>
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </BrowserRouter>
      ,
    </>
  );
}

export default App;
