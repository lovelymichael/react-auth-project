import React, { useState } from "react";
import axios from "axios";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Logo from "../assets/images/logo.png";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});

  const validate = () => {
    let error = {};

    if (!email) {
      error.email = "Email Required";
    }

    if (!password) {
      error.password = "Password Required";
    }

    setError(error);

    return Object.keys(error).length === 0;
  };

const loginUser = async (e) => {
  e.preventDefault();

  if (!validate()) {
    return;
  }

  const res = await axios.get(
    `http://localhost:3000/users?email=${email}&password=${password}`
  );

  if (res.data.length > 0) {
    localStorage.setItem("user", JSON.stringify(res.data[0]));

    navigate("/dashboard");
  } else {
    alert("Invalid Credentials");
  }
};
  return (
    <>
      <Container>
        <div className="d-flex align-items-center justify-content-center gap-2"  onSubmit={loginUser}>
          <img src={Logo} alt="Logo" />
          <h1 className="text-center">Login</h1>
        </div>

        <Form className="rounded-3 px-4 py-3 shadow">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter Your Email Address"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="text-danger">{error.email}</p>
          </Form.Group>
          <Form.Group className="mb-3" >
            <Form.Label className="fw-semibold">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your Password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="text-danger">{error.password}</p>
          </Form.Group>
          <div className="row mt-4 fw-semibold">
            <div className="col">
              <div className="form-check text-2">
                <input
                  id="remember-me"
                  name="remember"
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label" htmlFor="remember-me">
                  Remember Me
                </label>
              </div>
            </div>
            <div className="col-sm text-2 text-end">
              <Link to="/forget">Forgot Password ?</Link>
            </div>
          </div>

          <Button
  variant="primary"
  type="button"
  className="w-100 fw-semibold"
  onClick={loginUser}
>
  Login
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
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </Form>
      </Container>
    </>
  );
};
export default Login;
