import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Instructions from "../pages/Instructions";
import Exam from "../pages/Exam";
import ThankYou from "../pages/ThankYou";
import Terminated from "../pages/Terminated";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Instructions />} />
        <Route path="/exam" element={<Exam />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/terminated" element={<Terminated />} />
      </Routes>
    </BrowserRouter>
  );
}