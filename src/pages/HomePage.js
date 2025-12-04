import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="container py-5">
      {/* Title Section */}
      <div className="text-center mb-4">
        <h1 className="fw-bold">👨‍💻 Developer Directory App</h1>
        <p className="text-muted">
          A MERN-based directory to manage developer profiles with
          authentication and 🛡️ secure CRUD operations.
        </p>
      </div>

      {/* Feature Card */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title mb-3">🚀 What this app offers</h5>

              <ul className="mb-4">
                <li>🔐 Secure login using JWT Authentication</li>
                <li>🔍 Search, filter & sort developers easily</li>
                <li>✏️ Create, edit & delete developer profiles</li>
                <li>📇 Detailed profile view with role, experience & skills</li>
                <li>📱 Fully responsive Bootstrap UI</li>
              </ul>

              <p className="text-muted mb-0">
                Built using the powerful MERN stack ⚙️
                <br />
                <small>(MongoDB + Express + React + Node.js)</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
