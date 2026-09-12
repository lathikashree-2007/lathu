"use client";

import { useEffect, useState } from "react";
import CollegeCard from "./components/CollegeCard";

type Course = {
  id: number;
  name: string;
  collegeId: number;
};

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  averagePlacement: number;
  highestPlacement: number;
  courses: Course[];
};

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxFees, setMaxFees] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchColleges = async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams();

      if (search) params.set("search", search);
      if (location) params.set("location", location);
      if (minRating) params.set("minRating", minRating);
      if (maxFees) params.set("maxFees", maxFees);

      params.set("page", page.toString());
      params.set("limit", "6");

      const response = await fetch(
        `/api/colleges?${params.toString()}`
      );

      const data = await response.json();

      setColleges(data.colleges);
      setTotalPages(data.pagination.totalPages);
    } catch (error) {
      console.error("Failed to fetch colleges", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, [search, location, minRating, maxFees, page]);

  const handleCompare = (college: College) => {
    const existing = JSON.parse(
      localStorage.getItem("compareColleges") || "[]"
    );

    const alreadyAdded = existing.some(
      (item: College) => item.id === college.id
    );

    if (alreadyAdded) {
      alert("College already added for comparison.");
      return;
    }

    if (existing.length >= 3) {
      alert("You can compare maximum 3 colleges.");
      return;
    }

    const updated = [...existing, college];

    localStorage.setItem(
      "compareColleges",
      JSON.stringify(updated)
    );

    alert("College added for comparison!");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold text-gray-900">
            CollegeFinder
          </h1>

          <nav className="flex gap-6 text-sm font-medium">
            <a href="/" className="font-medium text-black hover:text-blue-600">
              Colleges
            </a>

            <a href="/compare" className="font-medium text-black hover:text-blue-600">
              Compare
            </a>
            <a href="/predictor" className="font-medium text-black hover:text-blue-600">Predictor</a>
            <a href="/discussions" className="font-medium text-black hover:text-blue-600">Discussions</a>
            <a
  href="/saved"
  className="font-medium text-black hover:text-blue-600"
>
  Saved Colleges
</a>

            <a href="/login" className="font-medium text-black hover:text-blue-600">
              Login
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-black px-6 py-16 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
            College Discovery Platform
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Find the right college for you
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            Search, compare and explore colleges based on
            fees, ratings, location and placements.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto -mt-8 max-w-6xl px-6">
        <div className="rounded-2xl bg-white p-5 shadow-lg">
          <div className="grid gap-4 md:grid-cols-4">
            {/* Search */}
            <input
              type="text"
              placeholder="🔍 Search college..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-black"
            />

            {/* Location */}
            <input
              type="text"
              placeholder="📍 Location"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setPage(1);
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-black"
            />

            {/* Rating */}
            <select
              value={minRating}
              onChange={(e) => {
                setMinRating(e.target.value);
                setPage(1);
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-black"
            >
              <option value="">⭐ Any Rating</option>
              <option value="4">4.0+ Rating</option>
              <option value="4.5">4.5+ Rating</option>
              <option value="4.8">4.8+ Rating</option>
            </select>

            {/* Fees */}
            <select
              value={maxFees}
              onChange={(e) => {
                setMaxFees(e.target.value);
                setPage(1);
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-black"
            >
              <option value="">💰 Any Fees</option>
              <option value="100000">Below ₹1 Lakh</option>
              <option value="200000">Below ₹2 Lakhs</option>
              <option value="300000">Below ₹3 Lakhs</option>
              <option value="400000">Below ₹4 Lakhs</option>
            </select>
          </div>
        </div>
      </section>

      {/* College Listing */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Explore Colleges
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Discover colleges that match your preferences.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            Page {page} of {totalPages}
          </span>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <p className="text-gray-500">
              Loading colleges...
            </p>
          </div>
        ) : colleges.length === 0 ? (
          <div className="rounded-2xl bg-white py-20 text-center shadow-sm">
            <h3 className="text-xl font-semibold">
              No colleges found
            </h3>

            <p className="mt-2 text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                onCompare={handleCompare}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="rounded-lg border bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={`rounded-lg px-4 py-2 ${
                  page === pageNumber
                    ? "bg-black text-white"
                    : "border bg-white"
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="rounded-lg border bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        )}
      </section>
    </main>
  );
}