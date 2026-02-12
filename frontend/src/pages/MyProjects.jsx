import Sidebar from "../components/Sidebar";

export default function MyProjects() {
  const projects = [
    { title: "Portfolio Website", desc: "Personal portfolio in React" },
    { title: "Blog Platform", desc: "Full stack blog system" },
    { title: "Fintech App", desc: "Blockchain-based app" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 md:p-10">
        <h2 className="text-2xl font-bold mb-6">My Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
            >
              <h3 className="text-lg font-bold mb-2">{proj.title}</h3>
              <p className="text-gray-500">{proj.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
