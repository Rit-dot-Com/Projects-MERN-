import React from 'react'
import { useLocation, Link } from 'react-router-dom'

function Navbar() {
  const location = useLocation();
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className={`text-lg font-bold ${location.pathname === "/" ? "text-blue-500" : ""}`}>NoteApp</Link>
        <div>
          <Link to="/" className={`mr-4 ${location.pathname === "/" ? "text-blue-500" : ""}`}>Home</Link>
          <Link to="/create-note" className={`${location.pathname === "/create-note" ? "text-blue-500" : ""}`}>Create Note</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
