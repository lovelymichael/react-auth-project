import React from "react";
import { useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";

const Otp = () => {

    const navigate = useNavigate();

    const verifyOtp = () =>{
        alert("OTP Verified");

        navigate("/")
    };
  return (
    <>
      <Container>
        <div className="d-flex align-items-center justify-content-center gap-2">
          <img src={Logo} alt="Logo" />
          <h1 className="text-center">Validate OTP</h1>
        </div>
        <p>
          Please enter the OTP (one time password) to verify your account. A
          Code has been sent to
          <span>*******179</span>
        </p>

        <Form className="rounded-3 px-4 py-3 shadow">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label className="fw-semibold">Enter 4 digit code</Form.Label>
            <div className="d-flex align-items-center justify-content-center">
              <Form.Control type="text" placeholder="" />
              <Form.Control type="text" placeholder="" />
              <Form.Control type="text" placeholder="" />
              <Form.Control type="text" placeholder="" />
            </div>
          </Form.Group>

          <Button
  variant="primary"
  type="button"
  className="w-100"
  onClick={verifyOtp}
>
  Verify
</Button>

          <p className="text-2 text-center fw-semibold">
            Didn't get the code? <Link to="/">Resend it</Link>
          </p>
        </Form>
      </Container>
    </>
  );
};

export default Otp;
