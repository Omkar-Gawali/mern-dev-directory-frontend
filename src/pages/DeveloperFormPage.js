import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const DeveloperFormPage = () => {
  const { id } = useParams(); // if present => edit
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    role: "Frontend",
    techStackInput: "",
    experience: "",
    description: "",
    joiningDate: "",
  });

  // Load existing developer in edit mode
  useEffect(() => {
    const fetchDeveloper = async () => {
      if (!isEditMode) return;

      try {
        setInitialLoading(true);
        const res = await axiosClient.get(`/api/developers/${id}`);
        const dev = res.data;

        setForm({
          name: dev.name || "",
          role: dev.role || "Frontend",
          techStackInput: dev.techStack ? dev.techStack.join(", ") : "",
          experience: dev.experience?.toString() || "",
          description: dev.description || "",
          joiningDate: dev.joiningDate
            ? new Date(dev.joiningDate).toISOString().slice(0, 10)
            : "",
        });
      } catch (err) {
        toast.error("Failed to load developer");
        navigate("/");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchDeveloper();
  }, [id, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const techStackArray = form.techStackInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      name: form.name,
      role: form.role,
      techStack: techStackArray,
      experience: Number(form.experience),
      description: form.description,
      joiningDate: form.joiningDate,
    };

    try {
      setLoading(true);

      if (isEditMode) {
        await axiosClient.put(`/api/developers/${id}`, payload);
        toast.success("Developer updated successfully");
      } else {
        await axiosClient.post("/api/developers", payload);
        toast.success("Developer created successfully");
      }

      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="text-center">
          <div className="spinner-border mb-2" role="status" />
          <div>Loading developer...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">
          {isEditMode ? "Edit Developer" : "Add New Developer"}
        </h3>
        <Link to="/" className="text-decoration-none">
          ← Back to list
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                name="name"
                type="text"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Role */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Role</label>
              <select
                name="role"
                className="form-select"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Full-Stack">Full-Stack</option>
              </select>
            </div>

            {/* Tech Stack */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Tech Stack (comma separated)
              </label>
              <input
                name="techStackInput"
                type="text"
                className="form-control"
                placeholder="React, Node.js, MongoDB"
                value={form.techStackInput}
                onChange={handleChange}
                required
              />
              <div className="form-text">
                Example: React, Node.js, MongoDB, Express
              </div>
            </div>

            {/* Experience */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Experience (years)
              </label>
              <input
                name="experience"
                type="number"
                min="0"
                className="form-control"
                value={form.experience}
                onChange={handleChange}
                required
              />
            </div>

            {/* Joining Date */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Joining Date</label>
              <input
                name="joiningDate"
                type="date"
                className="form-control"
                value={form.joiningDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Description / About
              </label>
              <textarea
                name="description"
                rows="4"
                className="form-control"
                placeholder="Short description about the developer..."
                value={form.description}
                onChange={handleChange}
              />
            </div>

            {/* Actions */}
            <div className="d-flex justify-content-end gap-2 mt-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn btn-outline-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
              >
                {loading
                  ? isEditMode
                    ? "Updating..."
                    : "Creating..."
                  : isEditMode
                  ? "Update Developer"
                  : "Create Developer"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DeveloperFormPage;
