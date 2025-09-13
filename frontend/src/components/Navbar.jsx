import React from 'react'

// Navbar.jsx
export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">Save Walter White</h1>
      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
        Donate
      </button>
    </nav>
  );
}

