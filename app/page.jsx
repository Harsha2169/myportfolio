export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center relative z-10">
      {/* Profile Image */}
      <img
        src="/profile.jpg"
        alt="Profile"
        className="w-44 h-44 rounded-full shadow-2xl border-4 border-yellow-300 mb-6 hover:scale-105 transition transform"
      />

      {/* Animated Gradient Heading */}
      <h2 className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 text-transparent bg-clip-text animate-pulse">
        Welcome to My Portfolio
      </h2>

      {/* Subtitle */}
      <p className="mt-6 text-lg max-w-2xl text-gray-200">
        I’m <span className="font-bold text-yellow-300">Harsha Vardhan Reddy</span>, a passionate 
        <span className="text-green-300"> DevOps Engineer</span> & 
        <span className="text-cyan-300"> Data Science Enthusiast</span>.  
        Skilled in AWS, Docker, Kubernetes, Terraform, Python, Java, and CI/CD.
      </p>

      {/* Button */}
      <a
        href="/projects"
        className="mt-8 px-8 py-3 bg-yellow-400 text-black rounded-lg font-semibold shadow-lg hover:scale-110 transition transform"
      >
        🚀 View My Projects
      </a>
    </section>
  );
}
