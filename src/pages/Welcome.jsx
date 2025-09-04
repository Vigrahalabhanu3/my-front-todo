import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

function Welcome() {
  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dzu7g2yts/image/upload/v1756893641/9307421_u0g0ul.png')",
      }}
    >
      {/* Card Container */}
      <div className="relative bg-white/60 bg-opacity-90 shadow-2xl rounded-2xl p-10 max-w-lg text-center z-10">
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-purple-700 mb-4">
          🚀 Welcome to My Todo App
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
          Organize your tasks, boost productivity, and stay on track.
        </p>

        {/* Features */}
        <ul className="text-left text-gray-700 mb-6 space-y-3">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="text-green-500" size={20} />
           <span className="text-purple-600 font-semibold">Add</span>,<span className="text-purple-600 font-semibold">edit</span>and<span className="text-purple-600 font-semibold">delete</span> todos easily
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="text-green-500" size={20} />
            Mark tasks as  <span className="text-green-600 font-semibold">Complete</span> 
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="text-green-500" size={20} />
            Responsive and modern design
          </li>
        </ul>

        {/* Button */}
        <Link
          to="/todos"
          className="bg-purple-600 hover:bg-purple-800 text-white px-8 py-3 rounded-xl font-semibold shadow-md transition-transform transform hover:scale-110"
        >
          Go to ToDo Page
        </Link>
      </div>
    </div>
  );
}

export default Welcome;
