import { useState } from "react";
import emailjs from "emailjs-com";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // EmailJS send function
    emailjs
      .send(
        "service_pbwz8kn",     // replace with your EmailJS service ID
        "template_abv39fv",    // replace with your EmailJS template ID
        formData,
        "j0jVuAP9P9ngdvvhS"      // replace with your EmailJS public key
      )
      .then(
        (response) => {
          alert("✅ Message sent successfully!");
          console.log("SUCCESS!", response.status, response.text);
          setFormData({ name: "", email: "", message: "" });
        },
        (err) => {
          alert("❌ Failed to send message. Please try again later.");
          console.error("FAILED...", err);
        }
      );
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 
                 bg-cover bg-center bg-no-repeat relative pt-24 pb-24"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dzu7g2yts/image/upload/v1756893641/9307421_u0g0ul.png')",
      }}
    >
      <div className="absolute inset-0 from-black/40 via-black/20 to-black/40"></div>

      <div className="relative bg-white/30 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-lg z-10">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-purple-700">
          📧 Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-purple-800 mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border-2 rounded-lg bg-white/20 font-semibold placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-purple-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border-2 rounded-lg bg-white/20 font-semibold placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Enter your email"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-purple-700 mb-1 font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-3 border-2 rounded-lg bg-white/20 font-semibold placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              placeholder="Enter your message"
            ></textarea>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition-transform transform hover:scale-105 shadow-lg"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
