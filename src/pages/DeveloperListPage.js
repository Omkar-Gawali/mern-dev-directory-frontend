import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const DeveloperListPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [developers, setDevelopers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchDevelopers = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/api/developers", {
        params: {
          search,
          role,
          sort: "experience",
          order,
          page,
          limit: 6,
        },
      });
      setDevelopers(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      if (err.response?.status === 401) {
        toast.error("Session expired, please login again");
        logout();
        navigate("/login");
      } else {
        toast.error("Failed to load developers");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevelopers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, role, order, page]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Top bar */}

      <main className="container py-4">
        {/* Filters / Controls */}
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <div className="row g-3 align-items-center">
              <div className="col-md-6">
                <input
                  className="form-control"
                  placeholder="Search by name or tech stack"
                  value={search}
                  onChange={(e) => {
                    setPage(1);
                    setSearch(e.target.value);
                  }}
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => {
                    setPage(1);
                    setRole(e.target.value);
                  }}
                >
                  <option value="">All Roles</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Full-Stack">Full-Stack</option>
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                >
                  <option value="desc">Experience: High → Low</option>
                  <option value="asc">Experience: Low → High</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="d-flex justify-content-center py-5">
            <div className="text-center">
              <div className="spinner-border mb-2" role="status" />
              <div>Loading developers...</div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!loading && developers.length === 0 && (
          <div className="text-center text-muted py-5">
            <p className="mb-2">No developers found.</p>
            <p className="mb-0">Try adjusting filters or add a new one.</p>
          </div>
        )}

        {/* Developer cards */}
        <div className="row g-3">
          {!loading &&
            developers.map((dev) => (
              <div className="col-md-6" key={dev._id}>
                <Link
                  to={`/developers/${dev._id}`}
                  className="text-decoration-none text-dark"
                >
                  <div className="card shadow-sm h-100">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h5 className="card-title mb-1">{dev.name}</h5>
                          <p className="card-subtitle text-muted small">
                            {dev.role}
                          </p>
                        </div>
                        <span className="badge bg-light text-dark border">
                          {dev.experience} yrs
                        </span>
                      </div>

                      <div className="mt-2">
                        {dev.techStack?.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="badge bg-secondary-subtle text-secondary-emphasis me-1 mb-1 border"
                            style={{ fontSize: "0.75rem" }}
                          >
                            {tech}
                          </span>
                        ))}
                        {dev.techStack?.length > 4 && (
                          <span className="text-muted small ms-1">
                            +{dev.techStack.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
        </div>

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center mt-4">
            <nav>
              <ul className="pagination mb-0">
                <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page <= 1}
                  >
                    Prev
                  </button>
                </li>
                <li className="page-item disabled">
                  <span className="page-link">
                    Page {page} of {totalPages}
                  </span>
                </li>
                <li
                  className={`page-item ${
                    page >= totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </main>
    </div>
  );
};

export default DeveloperListPage;
