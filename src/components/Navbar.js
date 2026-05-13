import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-pink-200 shadow-md px-6 py-4 flex justify-between">
      <h1 className="text-xl font-bold text-pink-800">
        Multiple Diagnosis System
      </h1>

      <div className="space-x-6 text-pink-700 font-medium">
        <Link to="/">Home</Link>
        <Link to="/about">About Project</Link>
        <Link to="/advisor">Advisor</Link>
        <Link to="/team">Team Member</Link>
      </div>
    </nav>
  );
}

export default Navbar;