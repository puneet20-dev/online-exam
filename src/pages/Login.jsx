import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";


export default function Login() {
  const navigate = useNavigate();
  const [registration, setRegistration] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/login", {
        registration_number: registration,
        date_of_birth: dob,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("student", JSON.stringify(response.data.student));

      if(response.data.student.isTerminated == 'terminated')
      {
        navigate("/terminated");
      }else{   

      toast.success(response.data.message || "Login Successful");



  //navigate("/dashboard");

      const openExamWindow = () => {

const examWindow = window.open(
  "/dashboard",
  "ExamWindow",
  `width=${window.screen.width},
  height=${window.screen.height},
  top=0,
  left=0,
  toolbar=no,
  menubar=no,
  location=no,
  status=no,
  scrollbars=yes,
  resizable=no,
  fullscreen=yes`
);

        if (examWindow) {
          examWindow.focus();
        } else {
          toast.error("Popup blocked! Please allow popups.");
        }
      };

     openExamWindow();
    }

    } catch (error) {

      if (error.response && error.response.data) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img
          src="https://onlineexam.niilmuniversity.ac.in/images/logo.png"
          alt="Logo"
          className="logo"
        />

        <h2>STUDENT LOGIN</h2>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Registration Number</label>
            <input
              type="text"
              placeholder="Registration Number"
              value={registration}
              onChange={(e) => setRegistration(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Please Wait..." : "SIGN IN"}
          </button>
        </form>
      </div>
    </div>
  );
}