export default function Experience() {
  const experiences = [
    { role: "DevOps Engineer Intern", company: "Rooman Technology", desc: "Worked on CI/CD pipelines, Docker, AWS, Terraform." },
    { role: "ML Intern", company: "Slashmark", desc: "Worked on OCR, NLP, and RNN models." },
    { role: "Python Intern", company: "APSSDC", desc: "Worked on Fake News Detection using Python and NLP." },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Experience</h2>
      <ul className="space-y-4">
        {experiences.map((exp, idx) => (
          <li key={idx} className="p-4 bg-white shadow rounded-lg">
            <h3 className="text-xl font-semibold">{exp.role} – {exp.company}</h3>
            <p className="text-gray-700">{exp.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
