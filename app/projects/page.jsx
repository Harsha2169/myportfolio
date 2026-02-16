export default function ProjectsPage() {
  const projects = [
    { title: "📰 Fake News Detection", desc: "Detects fake news using Python & NLP." },
    { title: "🖼️ Image Enhancement with RNNs", desc: "Improves image quality using Deep Learning." },
    { title: "☕ Café Website on AWS", desc: "Deployed café website with AWS & CI/CD pipeline." },
    { title: "🤖 AI Appointment Assistant", desc: "Smart booking assistant with FastAPI & Streamlit." },
  ];

  return (
    <section className="max-w-5xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-300 to-yellow-400 text-transparent bg-clip-text">
        🚀 My Projects
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="p-6 bg-white/10 text-white rounded-2xl shadow-xl hover:scale-105 transition backdrop-blur-md">
            <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-200">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
