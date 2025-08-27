import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-[#09112b] px-6 md:px-12 py-4 flex items-center justify-between shadow-md">
      <div className="text-2xl font-bold tracking-wide">
        <span className="text-white">MY</span>
        <span className="text-red-500"> SPORTS</span>
      </div>
      <ul className="hidden md:flex gap-6 text-sm font-medium">
        {["Home", "Schedule", "Streaming", "Score", "Highlights", "IPL 2025", "The Hundred"].map(
          (item) => (
            <li key={item}>
              <a href="#" className="hover:text-red-500 transition-colors duration-200">
                {item}
              </a>
            </li>
          )
        )}
      </ul>
      <button className="md:hidden text-white text-2xl">☰</button>
    </nav>
  );
}