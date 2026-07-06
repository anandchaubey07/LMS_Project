import { useState } from "react";
import "./App.css";

import UserManagement from "./components/UserManagement";
import CourseManagement from "./components/CourseManagement";
import CouponManagement from "./components/CouponManagement";
import PaymentManagement from "./components/PaymentManagement";

function App() {
  const [activeSection, setActiveSection] = useState("users");

  const renderSection = () => {
    switch (activeSection) {
      case "users":
        return <UserManagement />;
      case "courses":
        return <CourseManagement />;
      case "coupons":
        return <CouponManagement />;
      case "payments":
        return <PaymentManagement />;
      default:
        return <UserManagement />;
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Learning Management System</h1>
        <p>MERN Stack Dashboard</p>
      </header>

      <nav className="navbar">
        <button onClick={() => setActiveSection("users")}>
          Users
        </button>

        <button onClick={() => setActiveSection("courses")}>
          Courses
        </button>

        <button onClick={() => setActiveSection("coupons")}>
          Coupons
        </button>

        <button onClick={() => setActiveSection("payments")}>
          Payments
        </button>
      </nav>

      <main className="content">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;