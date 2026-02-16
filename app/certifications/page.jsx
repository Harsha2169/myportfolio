export default function Certifications() {
  const certs = [
    "Python (Udemy)",
    "Machine Learning to Generative AI (IBM)",
    "Web Development (NSDC)",
    "Cybersecurity & Networking (Cisco)",
    "Google Data Analytics",
    "Microsoft Azure"
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Certifications</h2>
      <ul className="list-disc pl-6">
        {certs.map((cert, idx) => <li key={idx}>{cert}</li>)}
      </ul>
    </section>
  );
}
