import React from "react";
import Navbar from "../Components/Navbar";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h1>Welcome {user.name}</h1>
      </div>
    </>
  );
};
export default Dashboard;
