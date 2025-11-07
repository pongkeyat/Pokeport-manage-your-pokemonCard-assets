import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import News from "../pages/News";
import AuthModal from "../components/AuthModal";

function TabNavigator() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <Router>
      <div className="text-center m-0 p-0 w-100 ">
        {/* 🌟 Navbar */}
        <Navbar bg="light" expand="lg" className="shadow-sm m-0 p-0 sticky-top">
          <Container fluid className="m-0 text-dark">
            <Navbar.Brand
              as={Link}
              to="/"
              className="ms-3"
              style={{ cursor: "pointer" }}
            >
              PokeForlio
            </Navbar.Brand>

            <Nav className="ms-auto me-3 d-flex align-items-center">
              {/* 🔹 Show News link always */}
              <Link to="/news" className="btn btn-outline-light me-2 text-dark fw-semibold">
                News
              </Link>

              {!token ? (
                <>
                  <Button
                    variant="outline-primary text-dark fw-semibold"
                    className="me-2"
                    onClick={() => setShowLogin(true)}
                  >
                    Login
                  </Button>
                  <Button
                    variant="primary text-dark fw-semibold"
                    onClick={() => setShowRegister(true)}
                  >
                    Register
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline-primary text-dark fw-semibold"
                    className="me-2"
                    as={Link}
                    to="/profile"
                  >
                    Profile
                  </Button>
                  <Button variant="outline-primary text-dark fw-semibold" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              )}
            </Nav>
          </Container>
        </Navbar>

        {/* 🧑‍💻 Auth Modals */}
        <AuthModal
          show={showLogin}
          handleClose={() => setShowLogin(false)}
          mode="login"
        />
        <AuthModal
          show={showRegister}
          handleClose={() => setShowRegister(false)}
          mode="register"
        />

        {/* 🧭 Routes */}
        <div style={{ paddingTop: "80px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/news" element={<News />} /> 
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default TabNavigator;
