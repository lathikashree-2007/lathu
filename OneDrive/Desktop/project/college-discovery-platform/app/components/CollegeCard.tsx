import SaveButton from "./SaveButton";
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

type CollegeCardProps = {
  college: College;
  onCompare: (college: College) => void;
};

export default function CollegeCard({
  college,
  onCompare,
}: CollegeCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* College Name */}
      <h2 className="text-xl font-bold text-gray-900">
        {college.name}
      </h2>

      {/* Location */}
      <p className="mt-2 text-sm text-gray-500">
        📍 {college.location}
      </p>

      {/* Rating */}
      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-lg bg-yellow-100 px-2 py-1 text-sm font-semibold text-yellow-700">
          ⭐ {college.rating}
        </span>
        <span className="text-sm text-gray-500">
          Rating
        </span>
      </div>

      {/* Fees */}
      <div className="mt-4">
        <p className="text-sm text-gray-500">Annual Fees</p>
        <p className="text-lg font-bold text-gray-900">
          ₹{college.fees.toLocaleString("en-IN")}
        </p>
      </div>

      {/* Placement */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">
            Avg Placement
          </p>
          <p className="mt-1 font-semibold">
            ₹{(college.averagePlacement / 100000).toFixed(1)}L
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">
            Highest
          </p>
          <p className="mt-1 font-semibold">
            ₹{(college.highestPlacement / 100000).toFixed(1)}L
          </p>
        </div>
      </div>

      {/* Courses */}
      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-700">
          Popular Courses
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {college.courses.slice(0, 2).map((course) => (
            <span
              key={course.id}
              className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700"
            >
              {course.name}
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onCompare(college)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Compare
        </button>
         <SaveButton collegeId={college.id} />

        <a
          href={`/colleges/${college.id}`}
          className="flex-1 rounded-lg bg-black px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          View Details
        </a>
      </div>
    </div>
  );
}