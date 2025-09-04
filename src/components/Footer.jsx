import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bottom-0 w-full bg-white/20 text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
      {/* Left side */}
      <h1 className="text-xl font-bold text-purple-700">Bhanu</h1>

      {/* Right side */}
      <ul className="flex gap-6">
        <li>
          <Link to="/contact" className="hover:underline text-purple-700 font-extrabold">
            📧 Contact
          </Link>
        </li>
      </ul>
    </footer>
  );
}

export default Footer;
