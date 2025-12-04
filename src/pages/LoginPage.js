// src/pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";

const LoginPage = () => {
  const { login, setLoading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axiosClient.post("/api/auth/login", form);
      login(res.data.user, res.data.token);
      toast.success("Logged in!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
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
              <h1 className="fw-bold mb-3">👨‍💻 Developer Directory</h1>
              <p className="mb-3">
                Login to manage developer profiles, explore teams, and keep the
                directory fresh!
              </p>
              <ul className="small">
                <li>🔐 Secure JWT authentication</li>
                <li>👥 View & manage developer team</li>
                <li>⚙️ MERN stack + Bootstrap UI</li>
              </ul>
            </div>
          </div>

          {/* Card */}
          <div className="col-lg-4 col-md-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h3 className="text-center mb-1">Welcome back</h3>
                <p className="text-center small opacity-75 mb-4">
                  Login to continue
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button className="btn btn-primary w-100 mt-2" type="submit">
                    Login
                  </button>

                  <p className="text-center mt-3 mb-0 small">
                    No account yet?{" "}
                    <Link to="/signup" className="text-decoration-none">
                      Create one
                    </Link>
                  </p>
                </form>
              </div>
            </div>

            <p className="text-center small opacity-75 mt-3 mb-0">
              Tip: Use a valid email 🙂
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
