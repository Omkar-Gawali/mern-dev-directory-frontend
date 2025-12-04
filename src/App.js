import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import DeveloperListPage from "./pages/DeveloperListPage";
import DeveloperProfilePage from "./pages/DeveloperProfilePage";
import DeveloperFormPage from "./pages/DeveloperFormPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" />
          <Navbar />

          <Routes>
            {/* Public routes */}
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<DeveloperListPage />} />
              <Route path="/developers/new" element={<DeveloperFormPage />} />
              <Route
                path="/developers/:id/edit"
                element={<DeveloperFormPage />}
              />
              <Route
                path="/developers/:id"
                element={<DeveloperProfilePage />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
