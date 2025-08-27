import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";

export default function App() {
  return (
    <div className="bg-[#0b1437] text-white min-h-screen">
      <Navbar />
      <Banner />
    </div>
  );
}