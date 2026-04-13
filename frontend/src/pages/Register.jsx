import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [error, setError] = useState("");

  // ✅ Validation
  const validateForm = () => {
    if (form.name.length < 20 || form.name.length > 60) {
      return "Name must be between 20 and 60 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return "Invalid email format";
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
    if (!passwordRegex.test(form.password)) {
      return "Password must be 8-16 chars, include uppercase & special character";
    }

    if (form.address.length > 400) {
      return "Address must be less than 400 characters";
    }

    return null;
  };

  // ✅ Submit
  const handleRegister = async () => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await API.post("/auth/signup", form);

      alert("Registration Successful ✅");

      navigate("/"); // ✅ React navigation
    } catch (err) {
      setError(err.response?.data?.msg || "Registration Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      
      {/* 🔥 Heading */}
      <h1>Welcome to Store Rating ⭐</h1>
      <p>Create your account to rate stores</p>

      {/* ❌ Error */}
      {error && <p className="error">{error}</p>}

      {/* 📝 Form */}
      <input
        placeholder="Full Name (20-60 characters)"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        placeholder="Address"
        value={form.address}
        onChange={(e) =>
          setForm({ ...form, address: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button onClick={handleRegister}>
        Register
      </button>

      {/* 🔗 Login link */}
      <p style={{ marginTop: "15px" }}>
        Already a user? <a href="/">Login here</a>
      </p>
    </div>
  );
}