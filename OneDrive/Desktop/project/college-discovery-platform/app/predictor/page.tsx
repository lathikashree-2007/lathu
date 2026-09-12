"use client";

import { useState } from "react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  averagePlacement: number;
  highestPlacement: number;
};

export default function PredictorPage() {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState("");
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePredict() {
    setError("");
    setColleges([]);

    const rankNumber = Number(rank);

    if (!rankNumber || rankNumber <= 0) {
      setError("Please enter a valid rank");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/predictor?exam=${encodeURIComponent(
          exam
        )}&rank=${rankNumber}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to get recommendations");
        return;
      }

      setColleges(data.recommendations);
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">

        <a
          href="/"
          className="text-blue-600 hover:underline"
        >
          ← Back to Colleges
        </a>

        <div className="bg-white rounded-2xl shadow-lg p-8 mt-6">

          <h1 className="text-3xl font-bold">
            College Predictor 🎯
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your exam and rank to get college recommendations.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mt-8">

            {/* EXAM */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Entrance Exam
              </label>

              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
              >
                <option value="JEE Main">JEE Main</option>
                <option value="JEE Advanced">JEE Advanced</option>
              </select>
            </div>

            {/* RANK */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Your Rank
              </label>

              <input
                type="number"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="Example: 5000"
                min="1"
                className="w-full border border-gray-300 rounded-lg px-4 py-3"
              />
            </div>

          </div>

          <button
            onClick={handlePredict}
            disabled={loading}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Finding Colleges..." : "Predict Colleges"}
          </button>

          {error && (
            <p className="text-red-600 bg-red-50 p-4 rounded-lg mt-6">
              {error}
            </p>
          )}

        </div>

        {/* RESULTS */}

        {colleges.length > 0 && (
          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-5">
              Recommended Colleges
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {colleges.map((college) => (
                <div
                  key={college.id}
                  className="bg-white rounded-xl shadow p-6"
                >
                  <h3 className="text-xl font-bold">
                    {college.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    📍 {college.location}
                  </p>

                  <p className="mt-4">
                    ⭐ Rating: {college.rating}
                  </p>

                  <p className="mt-2">
                    💰 Fees: ₹
                    {college.fees.toLocaleString("en-IN")}
                  </p>

                  <p className="mt-2">
                    📈 Avg Placement: ₹
                    {college.averagePlacement.toLocaleString("en-IN")}
                  </p>

                  <a
                    href={`/colleges/${college.id}`}
                    className="inline-block mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    View Details
                  </a>
                </div>
              ))}

            </div>
          </div>
        )}

      </div>
    </main>
  );
}