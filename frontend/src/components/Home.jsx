import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [stats, setStats] = useState({ donors: 0, amount: 0 });

  useEffect(() => {
    axios.get("http://localhost:5000/api/stats")
      .then(response => setStats(response.data))
      .catch(error => console.error("Error fetching stats:", error));
  }, []);

  return (
    <main className="flex flex-col items-center justify-center text-center bg-gray-900 text-gray-100 min-h-screen p-8">
      <img src="../public/_.jpeg" alt="Walter White" className="w-64 h-80 object-cover shadow-2xl border-4 border-gray-700 mb-8" />
      <h1 className="text-4xl font-extrabold mb-2 text-green-400">Help Walter Beat Cancer</h1>
      <h2 className="text-2xl font-semibold mb-6 text-gray-300">Father • Teacher • Husband</h2>
      <p className="text-lg text-gray-400 max-w-2xl mb-8 leading-relaxed">
        My dad is amazing. It's funny, but I didn't know that until I found out he was going to die...
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mb-8">
        <div className="bg-gray-800 px-6 py-4 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-green-400">{stats.donors}</h3>
          <p className="text-gray-300">Donors so far</p>
        </div>
        <div className="bg-gray-800 px-6 py-4 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-green-400">${stats.amount}</h3>
          <p className="text-gray-300">Total Raised</p>
        </div>
      </div>
      <Link to="/donate">
        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-xl font-semibold shadow-lg transition-all duration-300">
          Donate Now
        </button>
      </Link>
    </main>
  );
}

export default HomePage;
