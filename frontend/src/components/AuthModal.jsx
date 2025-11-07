import React, { useState } from "react";
import axios from "axios";
import { Modal, Button, Form } from "react-bootstrap";

function AuthModal({ show, handleClose, mode }) {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint =
      mode === "register"
        ? "http://localhost:5000/api/auth/register"
        : "http://localhost:5000/api/auth/login";

    try {
      const res = await axios.post(endpoint, formData);
      if (mode === "login") {
        localStorage.setItem("token", res.data.token);
        setMessage("✅ Logged in successfully!");
        setTimeout(() => window.location.reload(), 800);
      } else {
        setMessage(res.data.message || "✅ Registered successfully!");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Something went wrong!");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{mode === "register" ? "📝 Register" : "🔐 Login"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          {mode === "register" && (
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            {mode === "register" ? "Register" : "Login"}
          </Button>
        </Form>

        {message && <div className="alert alert-info mt-3 text-center">{message}</div>}
      </Modal.Body>
    </Modal>
  );
}

export default AuthModal;
