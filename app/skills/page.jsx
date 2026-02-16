export default function Skills() {
  const techSkills = [
    "Python", "Java", "SQL", "HTML", "CSS", 
    "Git & GitHub", "Docker", "Jenkins", 
    "Kubernetes", "Terraform", "AWS", "CI/CD"
  ];
  const softSkills = ["Problem Solving", "Teamwork", "Leadership"];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Skills</h2>
      <h3 className="text-xl font-semibold mt-4 mb-2">Technical Skills</h3>
      <ul className="list-disc pl-6">
        {techSkills.map((skill, idx) => <li key={idx}>{skill}</li>)}
      </ul>
      <h3 className="text-xl font-semibold mt-4 mb-2">Soft Skills</h3>
      <ul className="list-disc pl-6">
        {softSkills.map((skill, idx) => <li key={idx}>{skill}</li>)}
      </ul>
    </section>
  );
}
