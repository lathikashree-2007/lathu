"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Course = {
  id: number;
  name: string;
};

type Review = {
  id: number;
  userName: string;
  rating: number;
  comment: string;
};

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  overview: string;
  averagePlacement: number;
  highestPlacement: number;
  courses: Course[];
  reviews: Review[];
};

export default function CollegeDetails() {
  const params = useParams();
  const router = useRouter();

  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const response = await fetch(`/api/colleges/${params.id}`);

        if (!response.ok) {
          throw new Error("College not found");
        }

        const data = await response.json();
        setCollege(data);
      } catch (error) {
        setError("Failed to load college details");
      } finally {
        setLoading(false);
      }
    };

    fetchCollege();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading college details...</p>
      </div>
    );
  }

  if (error || !college) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">
            {error || "College not found"}
          </p>

          <button
            onClick={() => router.push("/")}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white"
          >
            Back to Colleges
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="mb-6 text-blue-600 hover:underline"
        >
          ← Back to Colleges
        </button>

        {/* College Header */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between gap-6">

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {college.name}
              </h1>

              <p className="text-gray-600 mt-2">
                📍 {college.location}
              </p>

              <div className="mt-4">
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                  ⭐ {college.rating}
                </span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-5 min-w-[220px]">
              <p className="text-gray-600">Annual Fees</p>

              <p className="text-2xl font-bold text-blue-700">
                ₹{college.fees.toLocaleString("en-IN")}
              </p>
            </div>

          </div>
        </div>

        {/* Overview */}
        <section className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">
            Overview
          </h2>

          <p className="text-gray-600 leading-7">
            {college.overview}
          </p>
        </section>

        {/* Placements */}
        <section className="grid md:grid-cols-2 gap-6 mb-6">

          <div className="bg-white rounded-2xl shadow-md p-8">
            <p className="text-gray-500">
              Average Placement
            </p>

            <p className="text-3xl font-bold text-green-600 mt-2">
              ₹{college.averagePlacement.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <p className="text-gray-500">
              Highest Placement
            </p>

            <p className="text-3xl font-bold text-purple-600 mt-2">
              ₹{college.highestPlacement.toLocaleString("en-IN")}
            </p>
          </div>

        </section>

        {/* Courses */}
        <section className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-5">
            Courses Offered
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {college.courses.map((course) => (
              <div
                key={course.id}
                className="border rounded-xl p-4 bg-gray-50"
              >
                📚 {course.name}
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-5">
            Student Reviews
          </h2>

          <div className="space-y-5">
            {college.reviews.map((review) => (
              <div
                key={review.id}
                className="border-b pb-5 last:border-b-0"
              >
                <div className="flex justify-between">
                  <p className="font-semibold">
                    {review.userName}
                  </p>

                  <p className="text-yellow-500">
                    {"⭐".repeat(review.rating)}
                  </p>
                </div>

                <p className="text-gray-600 mt-2">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}