import React from "react";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <div className="p-3 bg-dark text-white d-flex justify-content-between">
      <h3>Dashboard</h3>

      <Button variant="danger" onClick={logout}>
        Logout
      </Button>
    </div>
  );
};
export default Navbar;
