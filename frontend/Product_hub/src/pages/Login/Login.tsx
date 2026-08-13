import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/login/", {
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

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      console.log("Login Success:", data);

      const accessToken = data.access || data.token;
      if (accessToken) {
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("token", accessToken);
      }
      if (data.refresh) {
        localStorage.setItem("refresh_token", data.refresh);
      }

      console.log("Login Successful");
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      console.log(error instanceof Error ? error.message : "An unknown error occurred");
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

          <form onSubmit={handleLogin} style={{ width: "100%", display: "flex", flexDirection: "column" }}>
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

            <Button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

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