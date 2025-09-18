export default function Projects() {
  const projects = [
    {
      title: "ChatBot",
      desc: "AI-powered chatbot using React",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-900">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-gray-800 p-6 rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-400 mb-4">{p.desc}</p>
            <a
              href="http://react-ai-tool-woad.vercel.app"
              className="text-blue-400 hover:underline"
              target="_blank"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
