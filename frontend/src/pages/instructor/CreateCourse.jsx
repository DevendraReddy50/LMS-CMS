import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CreateCourse() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "Programming",
    difficulty: "Beginner",
    thumbnail: "",
    description: "",
    price: 499,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createCourse = () => {
    if (!form.title || !form.thumbnail || !form.description) {
      return alert("⚠ Please fill all required fields");
    }

    const courses =
      JSON.parse(localStorage.getItem("all_courses")) || [];

    const newCourse = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      difficulty: form.difficulty,
      instructor: user.name,
      instructorEmail: user.email,
      thumbnail: form.thumbnail,
      description: form.description,
      price: form.price,
      published: true,
    };

    courses.push(newCourse);
    localStorage.setItem("all_courses", JSON.stringify(courses));

    alert("✅ Course created successfully!");
    navigate("/instructor/my-courses");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">
      <h1 className="text-2xl font-semibold mb-6">➕ Create New Course</h1>

      <input
        name="title"
        placeholder="Course Title"
        className="w-full mb-4 p-3 border rounded"
        onChange={handleChange}
      />

      <input
        name="thumbnail"
        placeholder="Course Image URL"
        className="w-full mb-4 p-3 border rounded"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Course Description"
        className="w-full mb-4 p-3 border rounded"
        onChange={handleChange}
      />

      <div className="grid grid-cols-2 gap-4 mb-4">
        <select
          name="category"
          className="p-3 border rounded"
          onChange={handleChange}
        >
          <option>Programming</option>
          <option>Web Development</option>
          <option>AI</option>
          <option>Database</option>
        </select>

        <select
          name="difficulty"
          className="p-3 border rounded"
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <input
        name="price"
        type="number"
        className="w-full mb-6 p-3 border rounded"
        value={form.price}
        onChange={handleChange}
      />

      <button
        onClick={createCourse}
        className="w-full bg-purple-600 text-white py-3 rounded-lg"
      >
        Create Course
      </button>
    </div>
  );
}

// import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function CreateCourse() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");

//   const createCourse = () => {
//     if (!title) return alert("Enter course title");

//     const courses =
//       JSON.parse(localStorage.getItem("all_courses")) || [];

//     courses.push({
//       id: Date.now(),
//       title,
//       instructor: user.name,
//       instructorEmail: user.email,
//       published: true,
//       category: "General"
//     });

//     localStorage.setItem("all_courses", JSON.stringify(courses));
//     navigate("/instructor/my-courses");
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-semibold mb-4">➕ Create Course</h1>

//       <input
//         className="border px-4 py-2 rounded w-full mb-4"
//         placeholder="Course Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <button
//         onClick={createCourse}
//         className="bg-purple-600 text-white px-6 py-2 rounded"
//       >
//         Create Course
//       </button>
//     </div>
//   );
// }
