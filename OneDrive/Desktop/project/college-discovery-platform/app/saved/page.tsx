"use client";

import { useEffect, useState } from "react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  averagePlacement: number;
  highestPlacement: number;
};

type SavedCollege = {
  id: number;
  college: College;
};

export default function SavedCollegesPage() {
  const [savedColleges, setSavedColleges] = useState<SavedCollege[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSavedColleges() {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login first");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/saved-colleges", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || "Failed to load saved colleges");
          return;
        }

        setSavedColleges(data.savedColleges);
      } catch (error) {
        console.error(error);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchSavedColleges();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-lg">Loading saved colleges...</p>
      </main>
    );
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

        <h1 className="text-3xl font-bold mt-6">
          My Saved Colleges
        </h1>

        {error && (
          <p className="text-red-600 bg-red-50 p-4 rounded-lg mt-6">
            {error}
          </p>
        )}

        {!error && savedColleges.length === 0 && (
          <div className="bg-white rounded-xl shadow p-8 mt-6 text-center">
            <p className="text-gray-500">
              You haven't saved any colleges yet.
            </p>

            <a
              href="/"
              className="inline-block mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Explore Colleges
            </a>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {savedColleges.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-6"
            >
              <h2 className="text-xl font-bold">
                {item.college.name}
              </h2>

              <p className="text-gray-500 mt-2">
                📍 {item.college.location}
              </p>

              <p className="mt-4">
                ⭐ {item.college.rating}
              </p>

              <p className="mt-2">
                💰 ₹{item.college.fees.toLocaleString("en-IN")}
              </p>

              <p className="mt-2">
                📈 Avg Placement: ₹
                {item.college.averagePlacement.toLocaleString("en-IN")}
              </p>

              <a
                href={`/colleges/${item.college.id}`}
                className="inline-block mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                View Details
              </a>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}