"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Course = {
  id: number;
  name: string;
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

export default function ComparePage() {
  const [colleges, setColleges] = useState<College[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("compareColleges");

    if (saved) {
      setColleges(JSON.parse(saved));
    }
  }, []);

  const removeCollege = (id: number) => {
    const updated = colleges.filter((college) => college.id !== id);

    setColleges(updated);

    localStorage.setItem(
      "compareColleges",
      JSON.stringify(updated)
    );
  };

  if (colleges.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto text-center pt-20">

          <h1 className="text-3xl font-bold text-gray-900">
            Compare Colleges
          </h1>

          <p className="text-gray-600 mt-4">
            Select at least 2 colleges from the home page to compare them.
          </p>

          <Link
            href="/"
            className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Explore Colleges
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <a
          href="/"
          className="text-blue-600 hover:underline"
        >
          ← Back to Colleges
        </a>
            <h1 className="text-3xl font-bold text-gray-900">
              Compare Colleges
            </h1>

            <p className="text-gray-600 mt-2">
              Compare {colleges.length} colleges side by side.
            </p>
          </div>

          <Link
            href="/"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center"
          >
            + Add Colleges
          </Link>

        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-x-auto">

          <table className="w-full min-w-[700px] border-collapse">

            <thead>
              <tr className="border-b">

                <th className="text-left p-5 bg-gray-50 min-w-[180px]">
                  Feature
                </th>

                {colleges.map((college) => (
                  <th
                    key={college.id}
                    className="p-5 text-left min-w-[220px]"
                  >
                    <div className="font-bold text-lg text-gray-900">
                      {college.name}
                    </div>

                    <div className="text-sm text-gray-500 mt-1">
                      {college.location}
                    </div>

                    <button
                      onClick={() => removeCollege(college.id)}
                      className="text-sm text-red-500 hover:underline mt-3"
                    >
                      Remove
                    </button>
                  </th>
                ))}

              </tr>
            </thead>

            <tbody>

              {/* Location */}
              <tr className="border-b">
                <td className="p-5 font-semibold bg-gray-50">
                  Location
                </td>

                {colleges.map((college) => (
                  <td key={college.id} className="p-5">
                    {college.location}
                  </td>
                ))}
              </tr>

              {/* Fees */}
              <tr className="border-b">
                <td className="p-5 font-semibold bg-gray-50">
                  Annual Fees
                </td>

                {colleges.map((college) => (
                  <td key={college.id} className="p-5 font-semibold">
                    ₹{college.fees.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>

              {/* Rating */}
              <tr className="border-b">
                <td className="p-5 font-semibold bg-gray-50">
                  Rating
                </td>

                {colleges.map((college) => (
                  <td key={college.id} className="p-5">
                    ⭐ {college.rating}
                  </td>
                ))}
              </tr>

              {/* Average Placement */}
              <tr className="border-b">
                <td className="p-5 font-semibold bg-gray-50">
                  Average Placement
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="p-5 font-semibold text-green-600"
                  >
                    ₹{college.averagePlacement.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>

              {/* Highest Placement */}
              <tr className="border-b">
                <td className="p-5 font-semibold bg-gray-50">
                  Highest Placement
                </td>

                {colleges.map((college) => (
                  <td
                    key={college.id}
                    className="p-5 font-semibold text-purple-600"
                  >
                    ₹{college.highestPlacement.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>

              {/* Courses */}
              <tr>
                <td className="p-5 font-semibold bg-gray-50 align-top">
                  Courses
                </td>

                {colleges.map((college) => (
                  <td key={college.id} className="p-5 align-top">

                    <ul className="space-y-2">
                      {college.courses.map((course) => (
                        <li
                          key={course.id}
                          className="text-sm text-gray-700"
                        >
                          • {course.name}
                        </li>
                      ))}
                    </ul>

                  </td>
                ))}

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}