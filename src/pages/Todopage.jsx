import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // ✅ Set backend base URL
  const BASE_URL = "https://my-back-todo.onrender.com";

  useEffect(() => {
    axios.get(`${BASE_URL}/api/todos`)
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  }, []);

  const addTodo = async () => {
    if (!text) return;
    try {
      const res = await axios.post(`${BASE_URL}/api/todos`, { text });
      setTodos([...todos, res.data]);
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await axios.put(`${BASE_URL}/api/todos/${id}`, { completed: !completed });
      setTodos(todos.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 
                 bg-cover bg-center bg-no-repeat relative pt-15 pb-15"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dzu7g2yts/image/upload/v1756893641/9307421_u0g0ul.png')",
      }}
    >
      <div className="absolute inset-0 from-black/40 via-black/20 to-black/40"></div>

      <motion.div
        className="relative bg-white/40 backdrop-blur-md shadow-2xl rounded-2xl p-6 sm:p-8 w-full max-w-md sm:max-w-lg lg:max-w-xl z-10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-purple-700">
          ✨ ToDo App
        </h1>

        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a task..."
            className="border-2 rounded-xl p-3 font-semibold flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-600"
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center justify-center gap-2 transition-transform transform hover:scale-105"
          >
            <Plus size={18} /> Add
          </button>
        </div>

        <ul className="space-y-3 max-h-[260px] overflow-y-auto pr-2">
          <AnimatePresence>
            {todos.map(todo => (
              <motion.li
                key={todo._id}
                className="flex justify-between items-center bg-white/30 backdrop-blur-sm p-3 rounded-xl shadow-lg"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  onClick={() => toggleTodo(todo._id, todo.completed)}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="text-green-500" size={22} />
                  ) : (
                    <Circle className="text-gray-300" size={22} />
                  )}
                  <span
                    className={`text-lg break-words ${todo.completed ? "line-through text-gray-400" : "text-purple-800 font-semibold"}`}
                  >
                    {todo.text}
                  </span>
                </div>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-400 hover:text-red-600 transition-transform transform hover:scale-110"
                >
                  <Trash2 size={20} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>
    </div>
  );
}

export default TodoPage;
