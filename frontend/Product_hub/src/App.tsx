import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Signup from "./pages/Login/Signup/Signup";
import Dashboard from "./pages/Login/Dashboard/Dashboard";
import { Products } from "./pages/Login/Products/Product";
import { Categories } from "./pages/Categories/Categories";
import { AddProduct } from "./pages/Login/Products/AddProduct";
import { ProductDetails } from "./pages/Login/Products/ProductDetails"; // <-- Add this import

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/add" element={<AddProduct />} />
      <Route path="/products/details" element={<ProductDetails />} /> {/* <-- Add this route */}
      <Route path="/categories" element={<Categories />} />
    </Routes>
  );
}

export default App;
