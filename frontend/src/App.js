import "./App.css";
import UserManagement from "./components/UserManagement";
import CourseManagement from "./components/CourseManagement";
import CouponManagement from "./components/CouponManagement";
import PaymentManagement from "./components/PaymentManagement";

function App() {
  return (
    <div className="App">
      <h1>LMS Dashboard</h1>

      <UserManagement />
      <CourseManagement />
      <CouponManagement />
      <PaymentManagement />
    </div>
  );
}

export default App;