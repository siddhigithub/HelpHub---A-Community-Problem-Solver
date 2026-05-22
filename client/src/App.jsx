import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToastAlert from "./components/ToastAlert";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Report from "./pages/Report";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Forgot from "./pages/Forgot";
import AdminDashboard from "./pages/AdminDashboard";

/* PROTECTED ADMIN ROUTE  */
function AdminRoute({ children }) {
  const isAdmin = localStorage.getItem("adminLoggedIn") === "true";
  return isAdmin ? children : <Navigate to="/login" replace />;

  // Check if adminLoggedIn in localStorage is "true"
  //If YES → render the child component
  //If NO → redirect to login page
  //replace: Prevents user from going back to the protected page using browser back button
}

/* ================= MAIN LAYOUT ================= */
function Layout() {
  const location = useLocation();  // using LOcation to get current path

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <ToastAlert />

      <div className="flex-fill">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/report" element={<Report />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/forgot" element={<Forgot />} />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          {/* wraps AdminDashboard inside AdminRoute. */}
          {/* user visisits admin dminRoute checks localStorage is admin if yes welcome or else not */}

          <Route
            path="*"
            element={
              <h2 className="text-center mt-5">
                404 - Page Not Found
              </h2>
            }
          />
        </Routes>
      </div>

      {location.pathname === "/" && <Footer />}  {/*If path is / → show footer Else → hide footer*/}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />  {/* layout wrap inside router because all require router context*/ }
    </Router>
  );
}

export default App;
