import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage.";
import Workouts from "./pages/Workouts";
import DietPlans from "./pages/DietPlans";
import Contact from "./pages/Contact";

import "./index.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <>
      <Navbar />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/diet-plans" element={<DietPlans />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}
