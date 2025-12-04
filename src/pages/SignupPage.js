// src/pages/SignupPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";

function SignupPage() {
  const { setLoading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axiosClient.post("/api/auth/signup", form);
      toast.success("Account created successfully! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center align-items-center">
          {/* Left info panel */}
          <div className="col-lg-6 mb-4 mb-lg-0 d-none d-lg-block">
            <div
              className={`p-4 rounded ${
                theme === "dark"
                  ? "bg-dark bg-opacity-50 text-light"
                  : "bg-white bg-opacity-50 text-dark"
              }`}
            >
              <h1 className="fw-bold mb-3">🆕 Create your account</h1>
              <p className="mb-3">
                Join the Developer Directory to keep track of your team’s
                skills.
              </p>
              <ul className="small">
                <li>📇 Add role & experience</li>
                <li>🏷️ Add tech stack tags</li>
                <li>🔎 Search & filter teammates</li>
              </ul>
            </div>
          </div>

          {/* Signup card */}
          <div className="col-lg-4 col-md-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h3 className="text-center mb-1">Sign up</h3>
                <p className="text-center small opacity-75 mb-4">
                  It only takes a minute 🚀
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                      name="password"
                      type="password"
                      className="form-control"
                      placeholder="Password (min 6 characters)"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100 mt-2">
                    Create Account
                  </button>

                  <p className="text-center mt-3 mb-0 small">
                    Already have an account?{" "}
                    <Link to="/login" className="text-decoration-none">
                      Login
                    </Link>
                  </p>
                </form>
              </div>
            </div>

            <p className="text-center small opacity-75 mt-3 mb-0">
              Let’s get you started 💼
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
