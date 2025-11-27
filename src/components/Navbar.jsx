import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">My React Project</h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-gray-300">Translator</Link>
        <Link to="/random" className="hover:text-gray-300">Random String</Link>
      </div>
    </nav>
  );
}
