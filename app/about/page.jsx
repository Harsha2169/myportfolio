export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-300 to-blue-500 text-transparent bg-clip-text">
        About Me
      </h2>
      <div className="bg-white/10 p-6 rounded-xl shadow-xl backdrop-blur-md hover:scale-105 transition">
        <p className="text-lg text-gray-200">
          👋 Hi! I am <b>Harsha Vardhan Reddy</b>, a B.Tech CSE student at
          <b> Madanapalle Institute of Technology & Science</b>, graduating in 2025.
        </p>
        <p className="mt-4 text-gray-300">
          I am deeply passionate about <b>Cloud Computing, DevOps, and Machine Learning</b>.  
          I’ve built projects using AWS, Docker, Kubernetes, FastAPI, and RNNs.  
          Apart from tech, I enjoy cricket 🏏 and team collaboration.
        </p>
      </div>
    </section>
  );
}
