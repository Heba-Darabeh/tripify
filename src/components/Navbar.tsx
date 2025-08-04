import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-10 p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Tripify</h1>
      <div className="space-x-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">
          Destinations
        </Link>
        <Link to="/trips" className="text-gray-700 hover:text-blue-600">
          Trips
        </Link>
        <Link to="/settings" className="text-gray-700 hover:text-blue-600">
          Settings
        </Link>
      </div>
    </nav>
  );
}
