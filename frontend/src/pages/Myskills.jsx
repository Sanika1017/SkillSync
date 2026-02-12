import Sidebar from "../components/Sidebar";

export default function MySkills() {
  const skills = ["React", "Node.js", "Python", "ML", "UI/UX", "Figma"];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 md:p-10">
        <h2 className="text-2xl font-bold mb-6">My Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-xl shadow text-center hover:shadow-md"
            >
              {skill}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
