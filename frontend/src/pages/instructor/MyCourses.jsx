import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function MyCourses() {
  const { user } = useAuth();

  const courses =
    JSON.parse(localStorage.getItem("all_courses")) || [];

  const myCourses = courses.filter(
    (c) => c.instructorEmail === user.email
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-6">📚 My Courses</h1>

      {myCourses.length === 0 ? (
        <p>No courses created yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {myCourses.map((course) => (
            <div key={course.id} className="bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold">{course.title}</h2>
              <p className="text-sm text-slate-500">
                Status: {course.published ? "Published" : "Draft"}
              </p>

              <Link
                to={`/instructor/course/${course.id}/students`}
                className="block mt-3 text-purple-600"
              >
                View Students →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
