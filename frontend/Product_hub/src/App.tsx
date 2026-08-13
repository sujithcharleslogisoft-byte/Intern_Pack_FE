import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Signup from "./pages/Login/Signup/Signup";
import Dashboard from "./pages/Login/Dashboard/Dashboard";
import { Products } from "./pages/Login/Products/Product";
import { Categories } from "./pages/Categories/Categories";
import { AddProduct } from "./pages/Login/Products/AddProduct";
import { ProductDetails } from "./pages/Login/Products/ProductDetails"; // <-- Add this import
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
      <Route path="/products/add" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
      <Route path="/products/details" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
      <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
