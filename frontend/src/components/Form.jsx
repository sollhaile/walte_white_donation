// src/App.jsx
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [amount, setAmount] = useState(100);
  const [name, setName] = useState("Walter");
  const [email, setEmail] = useState("test@example.com");
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/donations")
      .then(res => res.json())
      .then(data => setDonations(data));
  }, []);

  const handleDonate = async () => {
    const response = await fetch("http://localhost:4000/donate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount,
        firstName: name,
        lastName: "White",
        email
      })
    });
    const data = await response.json();
    window.location.href = data.data.checkout_url; // redirect to Chapa demo
  };

  const totalDonated = donations.reduce((acc, d) => acc + d.amount, 0);
  const goal = 1000;
  const progress = Math.min((totalDonated / goal) * 100, 100);

  return (
    <div className="flex flex-col min-h-screen bg-black text-gray-200">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-8 gap-8">
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/walter.jpg"
            alt="Walter White"
            className="rounded-lg shadow-lg w-64 md:w-full object-cover"
          />
        </div>

        <div className="md:w-1/2 flex flex-col justify-center text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Help Walter Beat Cancer
          </h2>
          <p className="text-lg mb-6">
            Walter White is a loving husband, father, and high school chemistry
            teacher. He has been diagnosed with terminal lung cancer. Your donations
            will help cover his medical expenses.
          </p>

          {/* Donation Input */}
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            className="mb-4 px-4 py-2 rounded-lg text-black w-32"
          />
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="mb-4 px-4 py-2 rounded-lg text-black w-48"
            placeholder="Your Name"
          />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="mb-4 px-4 py-2 rounded-lg text-black w-64"
            placeholder="Email"
          />
          <button
            onClick={handleDonate}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-xl"
          >
            Donate Now
          </button>

          {/* Progress Bar */}
          <div className="mt-6 w-full bg-gray-700 rounded-full h-6">
            <div
              className="bg-green-600 h-6 rounded-full text-center text-black font-bold"
              style={{ width: `${progress}%` }}
            >
              {totalDonated} / {goal} ETB
            </div>
          </div>

          {/* Live Donation Feed */}
          <div className="mt-4 max-h-40 overflow-y-auto">
            {donations.map((d, idx) => (
              <p key={idx} className="text-gray-300">
                {d.name} donated {d.amount} ETB
              </p>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
