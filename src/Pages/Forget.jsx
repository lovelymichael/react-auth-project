import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Logo from "../assets/images/logo.png";

const Forget = () => {
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleForget = async () => {
    const res = await axios.get(`http://localhost:3000/users?email=${email}`);

    if (res.data.length > 0) {
      alert("OTP Sent");

      navigate("/otp");
    } else {
      alert("Email not Found");
    }
  };

  return (
    <>
      <Container>
        <div className="d-flex align-items-center justify-content-center gap-2">
          <img src={Logo} alt="Logo" />
          <h1 className="text-center">Forgot password?</h1>
        </div>
        <p>
          Enter the email address or mobile number you used when you joined and
          we will send you temporary password.
        </p>

        <Form className="rounded-3 px-4 py-3 shadow">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">
              Email or Mobile Number
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Email or Mobile Number"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100"
            onClick={handleForget}
          >
            Continue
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
            Return to <a href="login-2.html">Sign In</a>
          </p>
        </Form>
      </Container>
    </>
  );
};

export default Forget;
