export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Navbar */}
      <div className="bg-white shadow-md p-4 rounded-lg flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">SkillSync Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold">👩‍💻 Total Users</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">120</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold">📌 Projects Posted</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">35</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold">🤝 Teams Formed</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">18</p>
        </div>

      </div>

      {/* Welcome Section */}
      <div className="bg-white mt-6 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold">Welcome to SkillSync 🚀</h2>
        <p className="text-gray-600 mt-2">
          Find teammates based on skills, collaborate on projects, and build your portfolio.
        </p>
      </div>

    </div>
  );
}
