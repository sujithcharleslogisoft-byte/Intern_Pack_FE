import { useState } from "react";
import { Link } from "react-router-dom";

// import "./Login.css";

import AuthLayout from "../../layouts/AuthLayout";
import AuthCard from "../../components/AuthCard/AuthCard";
import Header from "../../components/Header/Header";
import Input from "../../components/Input/Input";
import PasswordInput from "../../components/Input/PasswordInput";
import Button from "../../components/Button/Button";


function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

 const handleLogin = async () => {
  setLoading(true);

  try {
    const response = await fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({  
        username,
        password,
      }),
    });

    const data = await response.json();
    localStorage.setItem("token", data.token);


    if (!response.ok) {
      throw new Error(data.detail || "Login failed");
    }

    console.log("Login Success:", data);

    if (data.token) {
      localStorage.setItem("token", data.token);
    }

    alert("Login Successful");


  } catch (error) {
    console.error(error);
    alert(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-page">
      <AuthLayout>
        <AuthCard>
        <Header
        title="Welcome back"
        subtitle="Log in to your ProductHub account."
        />

        <Input
        label="Username"
        placeholder="Enter your username"
        value={username}
        onChange={setUsername}
        required
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={setPassword}
          required
        />

        <div className="forgot-password">
          <a href="/forgot-password">Forgot Password?</a>
        </div>

        <Button onClick={handleLogin} disabled={loading}>
          {loading? "Signing in...": "Sign In"}
        </Button>


        <div className="signup-text">
          Don't have an account?{" "}
         <Link to="/signup">Sign Up</Link>
        </div>
      </AuthCard>
      </AuthLayout>
    </div>
  );
}

export default Login;