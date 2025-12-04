import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const DeveloperProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dev, setDev] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDev = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get(`/api/developers/${id}`);
      setDev(res.data);
    } catch (err) {
      toast.error("Failed to load developer");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDev();
  }, [id]);

  const handleDelete = async () => {
    const ok = window.confirm(
      "Are you sure you want to delete this developer?"
    );
    if (!ok) return;

    try {
      await axiosClient.delete(`/api/developers/${id}`);
      toast.success("Developer deleted");
      navigate("/");
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="text-center">
          <div className="spinner-border mb-2" role="status" />
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  if (!dev) {
    return (
      <div className="container py-5">
        <p className="text-center text-muted">Developer not found</p>
        <div className="text-center mt-3">
          <Link to="/" className="btn btn-outline-secondary btn-sm">
            ← Back to list
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <div className="mb-3">
          <Link to="/" className="text-decoration-none small text-secondary">
            ← Back to list
          </Link>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="card shadow-sm border border-danger">
              {/* Card header strip */}
              <div className="card-header bg-white border border-danger mb-4 d-flex justify-content-between align-items-center pt-3 pb-2 px-4">
                <div>
                  <span className="badge bg-primary-subtle text-primary-emphasis border small">
                    {dev.role}
                  </span>
                </div>
                <span className="badge bg-dark text-light small">
                  {dev.experience} yrs experience
                </span>
              </div>

              <div className="card-body px-4 pb-4 pt-0 ">
                <div className="row g-3 align-items-start border-bottom pb-3">
                  {/* Avatar */}
                  <div className="col-auto">
                    {dev.photoUrl ? (
                      <img
                        src={dev.photoUrl}
                        alt={dev.name}
                        className="rounded-circle border"
                        style={{
                          width: "90px",
                          height: "90px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-light d-flex align-items-center justify-content-center border"
                        style={{
                          width: "90px",
                          height: "90px",
                          fontSize: "2rem",
                        }}
                      >
                        {dev.name?.[0]}
                      </div>
                    )}
                  </div>

                  {/* Main info */}
                  <div className="col">
                    <div className="d-flex justify-content-between">
                      <div>
                        <h3 className="mb-1">{dev.name}</h3>
                        <p className="text-muted mb-1">{dev.role}</p>
                        <p className="mb-0 small text-muted">
                          Joined:{" "}
                          {dev.joiningDate
                            ? new Date(dev.joiningDate).toLocaleDateString()
                            : "N/A"}
                        </p>
                      </div>
                      <div className="d-flex flex-column gap-2 ms-3">
                        <Link
                          to={`/developers/${dev._id}/edit`}
                          className="btn btn-sm btn-primary"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={handleDelete}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech stack */}
                <div className="mt-3">
                  <h6 className="fw-semibold mb-2">Tech Stack</h6>
                  {dev.techStack && dev.techStack.length > 0 ? (
                    <div>
                      {dev.techStack.map((t) => (
                        <span
                          key={t}
                          className="badge bg-secondary-subtle text-secondary-emphasis border me-1 mb-1"
                          style={{ fontSize: "0.8rem" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted small mb-0">
                      No tech stack specified.
                    </p>
                  )}
                </div>

                {/* About */}
                <div className="mt-3">
                  <h6 className="fw-semibold mb-2">About</h6>
                  <p
                    className="small mb-0 text-secondary"
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {dev.description || "No description provided."}
                  </p>
                </div>

                {/* Meta info (optional small footer) */}
                <div className="mt-4 pt-3 border-top">
                  <p className="small text-muted mb-0">
                    Profile last updated on{" "}
                    {dev.updatedAt
                      ? new Date(dev.updatedAt).toLocaleString()
                      : new Date(dev.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfilePage;
