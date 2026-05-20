import React, { useState } from "react";
import axios from "axios";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Logo from "../assets/images/logo.png";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let error = {};

    if (!user.name) {
      error.name = "Name Required";
    }

    if (!user.email) {
      error.email = "Email Required";
    }
    if (!user.password) {
      error.password = "Password Required";
    } else if (user.password.length < 6) {
      error.password = "Minimum 6 Characters";
    }
    setError(error);

    return Object.keys(error).length === 0;
  };

 const registeUser = async (e) => {
  e.preventDefault();

  if (!validate()) {
    return;
  }

  await axios.post("http://localhost:3000/users", user);

  alert("Register Success");

  navigate("/");
};

  return (
    <>
      <Container>
        <div className="d-flex align-items-center justify-content-center gap-2">
          <img src={Logo} alt="Logo" />
          <h1 className="text-center">Register</h1>
        </div>

        <Form className="rounded-3 px-4 py-3 shadow">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Your Name"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
            <p className="text-danger">{error.name}</p>
          </Form.Group>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter Your Email Address"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
            <p className="text-danger">{error.email}</p>
          </Form.Group>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your Password"
              name="password"
              value={user.password}
              onChange={handleChange}
            />
            <p className="text-danger">{error.password}</p>
          </Form.Group>
          <div className="mb-3 mt-4">
            <div className="form-check text-2 fw-semibold">
              <input
                id="agree"
                name="agree"
                className="form-check-input"
                type="checkbox"
              />
              <label className="form-check-label" htmlFor="agree">
                I agree to the <a href="#">Terms</a> and{" "}
                <a href="#">Privacy Policy</a>.
              </label>
            </div>
          </div>
          <Button
  variant="primary"
  type="button"
  className="w-100"
  onClick={registeUser}
>
  Register
</Button>
          <div className="d-flex align-items-center my-3">
            <hr className="flex-grow-1 border-secondary" />
            <span className="mx-2 text-2 text-center fw-semibold">
              Or with Social Profile
            </span>
            <hr className="flex-grow-1 border-secondary" />
          </div>

          <div className="d-flex flex-column align-items-center mb-4">
            <ul className="social-icons social-icons-circle">
              <li className="social-icons-facebook">
                <a
                  href="#"
                  data-bs-toggle="tooltip"
                  data-bs-original-title="Log In with Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
              </li>
              <li className="social-icons-twitter">
                <a
                  href="#"
                  data-bs-toggle="tooltip"
                  data-bs-original-title="Log In with Twitter"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              </li>
              <li className="social-icons-google">
                <a
                  href="#"
                  data-bs-toggle="tooltip"
                  data-bs-original-title="Log In with Google"
                >
                  <i className="fab fa-google"></i>
                </a>
              </li>
              <li className="social-icons-linkedin">
                <a
                  href="#"
                  data-bs-toggle="tooltip"
                  data-bs-original-title="Log In with Linkedin"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </li>
            </ul>
          </div>
          <p className="text-2 text-center fw-semibold">
            Already have an account? <Link to="/">Sign In</Link>
          </p>
        </Form>
      </Container>
    </>
  );
};
export default Register;
