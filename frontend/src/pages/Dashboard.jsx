import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Dummy data for the "Find Mates" feature
  const [recommendedMates] = useState([
    { id: 1, name: "Sarah Chen", skills: ["React", "UI/UX"], interest: "FinTech" },
    { id: 2, name: "Alex Rivera", skills: ["Python", "ML"], interest: "HealthTech" },
    { id: 3, name: "James Lee", skills: ["Node.js", "AWS"], interest: "E-commerce" },
  ]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* 1. Sidebar (Navigation) */}
      <aside className="hidden md:flex flex-col w-64 bg-indigo-900 text-white p-6">
        <h1 className="text-2xl font-bold tracking-tight mb-10">SkillSync</h1>
        <nav className="space-y-4 flex-1">
          <a href="#" className="flex items-center space-x-3 bg-indigo-800 p-3 rounded-lg">
            <span>🏠</span> <span>Dashboard</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-800 p-3 rounded-lg transition">
            <span>🔍</span> <span>Find Mates</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-800 p-3 rounded-lg transition">
            <span>📂</span> <span>My Projects</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-800 p-3 rounded-lg transition">
            <span>💬</span> <span>Messages</span>
          </a>
        </nav>
        <button onClick={handleLogout} className="mt-auto flex items-center space-x-3 text-indigo-300 hover:text-white transition">
          <span>🚪</span> <span>Logout</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-10">
        
        {/* Top Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Hello, Student! 👋</h2>
            <p className="text-gray-500 text-sm">Find your next project partner today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 bg-white rounded-full shadow-sm border border-gray-200">🔔</button>
            <div className="w-10 h-10 rounded-full bg-indigo-500 border-2 border-white shadow-md"></div>
          </div>
        </header>

        {/* 2. Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg">
            <p className="text-blue-100 text-sm font-medium">Active Peers</p>
            <h3 className="text-3xl font-bold mt-1">1,240</h3>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg">
            <p className="text-indigo-100 text-sm font-medium">Open Projects</p>
            <h3 className="text-3xl font-bold mt-1">42</h3>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
            <p className="text-purple-100 text-sm font-medium">Collaborations</p>
            <h3 className="text-3xl font-bold mt-1">18</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 3. Recommended Mates (The "Core" Feature) */}
          <section className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">Suggested For Your Skills</h3>
              <button className="text-sm text-indigo-600 font-medium">View All</button>
            </div>
            
            <div className="space-y-4">
              {recommendedMates.map(mate => (
                <div key={mate.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-400">
                      {mate.name[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{mate.name}</h4>
                      <div className="flex gap-2 mt-1">
                        {mate.skills.map(skill => (
                          <span key={skill} className="text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-white border border-indigo-600 text-indigo-600 rounded-lg text-sm font-semibold hover:bg-indigo-600 hover:text-white transition">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Mini Profile / Search Filter */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Search</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Search by Skill (e.g. Figma)" 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                <option>All Interest Areas</option>
                <option>Web Development</option>
                <option>Mobile Apps</option>
                <option>Machine Learning</option>
              </select>
              <button className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition">
                Find My Partner
              </button>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}