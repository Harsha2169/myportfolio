export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-pink-300 to-red-500 text-transparent bg-clip-text">
        📬 Contact Me
      </h2>
      <div className="bg-white/10 text-white p-6 rounded-xl shadow-lg backdrop-blur-md hover:scale-105 transition">
        <p className="text-lg">📧 Email: <b>harsha.reddy.raju@gmail.com</b></p>
        <p className="mt-2">📞 Phone: <b>+91 6309895938</b></p>
        <p className="mt-2">🌍 Location: <b>Bangalore, India</b></p>
      </div>

      {/* Button */}
      <a
        href="mailto:harsha.reddy.raju@gmail.com"
        className="inline-block mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-300 transition"
      >
        ✉️ Send me an Email
      </a>
    </section>
  );
}
