export default function Skills() {
  const skills = ["React", "JavaScript", "TailwindCSS", "HTML", "Css", "Core Java", "Git", "GitHub"];
  return (
    <section id="skills" className="py-20 px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="bg-gray-800 px-6 py-3 rounded-lg shadow hover:bg-blue-600 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
