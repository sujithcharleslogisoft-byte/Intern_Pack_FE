import { useState } from "react";

// import "./Signup.css";

import AuthCard from "../../../components/AuthCard/AuthCard";

import AuthLayout from "../../../layouts/AuthLayout";
import Header from "../../../components/Header/Header";
import Input from "../../../components/Input/Input";
import PasswordInput from "../../../components/Input/PasswordInput";
import Button from "../../../components/Button/Button";


function Signup() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  function onCreateAccount(){
    console.log(
    "user created"
    )
  }

  return (
    <div className="signup-page">
        <AuthLayout>
        <AuthCard>

        <Header
        title="Create Account"
        subtitle="Create your ProductHub account."
        />
      
        <Input
        label="Full Name"
        placeholder="Enter your full name"
        value={name}
        onChange={setName}
         required
        />

        <Input
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={setEmail}
         required
        />

        <PasswordInput
        label="Password"
        placeholder="Create a password"
        value={password}
        onChange={setPassword}
        required
        />

        <PasswordInput
        label="Confirm Password"
        placeholder="Confirm your password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        required
        />


        <div className="terms">
        <input required type="checkbox" id="terms" />

         <label htmlFor="terms">
    I agree to the Terms & Conditions
         </label>
        </div>

        <Button onClick={onCreateAccount}>
        Create Account
        </Button>

        <div className="signup-text">
        Already have an account?
        <a href="/"> Sign In</a>
        </div>
        {/* Inputs */}

        {/* Checkbox */}

        {/* Button */}

        {/* Divider */}

        {/* Social */}

        {/* Footer */}

      </AuthCard>
      </AuthLayout>
    </div>
  );
}

export default Signup;