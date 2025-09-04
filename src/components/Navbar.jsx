import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkVariants = {
    hover: { scale: 1.1, color: "#ffe066" },
    tap: { scale: 0.95 },
  };

  return (
    <nav className="w-full z-50 px-6 py-4  bg-white/20 shadow-md mb-0.5">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold text-purple-700">My Todo App</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {["Home", "Todos"].map((item, index) => (
            <motion.li
              key={index}
              className="relative"
              variants={linkVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href={item === "Home" ? "/" : "/todos"}
                className="transition-colors text-purple-700 font-bold"
              >
                {item}
              </a>
              {/* Underline animation */}
              <motion.div
                className="absolute left-0 bottom-[-4px] h-[2px] bg-yellow-300"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden backdrop-blur-md bg-white/20 rounded-lg p-4">
          {["Home", "Todos"].map((item, index) => (
            <motion.li
              key={index}
              className="relative"
              variants={linkVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href={item === "Home" ? "/" : "/todos"}
                className="transition-colors"
              >
                {item}
              </a>
              <motion.div
                className="absolute left-0 bottom-[-4px] h-[2px] bg-yellow-300"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
