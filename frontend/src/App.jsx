import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LandingPage from "./pages/LandingPage";
import ProtectedRoute from "./components/ProtectedRoute";

/* Dashboards */
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

/* Layouts */
import StudentLayout from "./layouts/StudentLayout";
import InstructorLayout from "./layouts/InstructorLayout";

/* Student Pages */
import MyCourses from "./pages/student/MyCourses";
import CourseCatalog from "./pages/student/CourseCatalog";
import MyCertificates from "./pages/student/MyCertificates";
import StudentAnalytics from "./pages/student/StudentAnalytics";
import PaymentHistory from "./pages/student/PaymentHistory";
import MyProfile from "./pages/student/MyProfile";

/* Student Full Screen Pages */
import CourseDetail from "./pages/student/CourseDetail";
import EnrollCourse from "./pages/student/EnrollCourse";
import CoursePlayer from "./pages/student/CoursePlayer";
import CertificatePage from "./pages/student/CertificatePage";

/* Instructor Pages */
import InstructorCourses from "./pages/instructor/MyCourses";
import CreateCourse from "./pages/instructor/CreateCourse";
import CourseStudents from "./pages/instructor/CourseStudents";
import CourseAnalytics from "./pages/instructor/CourseAnalytics";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1">
        <Routes>

          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ================= STUDENT ROUTES (WITH SIDEBAR) ================= */}
          <Route
            element={
              <ProtectedRoute allowedRole="student">
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard/student" element={<StudentDashboard />} />
            <Route path="/student/my-courses" element={<MyCourses />} />
            <Route path="/student/catalog" element={<CourseCatalog />} />
            <Route path="/student/certificates" element={<MyCertificates />} />
            <Route path="/student/analytics" element={<StudentAnalytics />} />
            <Route path="/student/payments" element={<PaymentHistory />} />
            <Route path="/student/profile" element={<MyProfile />} />
          </Route>

          {/* ================= STUDENT FULL-SCREEN ROUTES ================= */}
          <Route
            path="/course-details/:id"
            element={
              <ProtectedRoute allowedRole="student">
                <CourseDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/enroll/:id"
            element={
              <ProtectedRoute allowedRole="student">
                <EnrollCourse />
              </ProtectedRoute>
            }
          />

          <Route
            path="/course/:id"
            element={
              <ProtectedRoute allowedRole="student">
                <CoursePlayer />
              </ProtectedRoute>
            }
          />

          <Route
            path="/certificate/:id"
            element={
              <ProtectedRoute allowedRole="student">
                <CertificatePage />
              </ProtectedRoute>
            }
          />

          {/* ================= INSTRUCTOR ROUTES (WITH SIDEBAR) ================= */}
          <Route
            element={
              <ProtectedRoute allowedRole="instructor">
                <InstructorLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard/instructor" element={<InstructorDashboard />} />
            <Route path="/instructor/my-courses" element={<InstructorCourses />} />
            <Route path="/instructor/create-course" element={<CreateCourse />} />
            <Route path="/instructor/analytics" element={<CourseAnalytics />} />
            <Route
              path="/instructor/course/:id/students"
              element={<CourseStudents />}
            />
          </Route>

          {/* ================= ADMIN ROUTE ================= */}
          <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </div>
    </div>
  );
}

// import { Routes, Route, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import LandingPage from "./pages/LandingPage";
// import ProtectedRoute from "./components/ProtectedRoute";

// /* Dashboards */
// import StudentDashboard from "./pages/StudentDashboard";
// import InstructorDashboard from "./pages/InstructorDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// /* Student Layout & Pages */
// import StudentLayout from "./layouts/StudentLayout";
// import MyCourses from "./pages/student/MyCourses";
// import CourseCatalog from "./pages/student/CourseCatalog";
// import MyCertificates from "./pages/student/MyCertificates";
// import StudentAnalytics from "./pages/student/StudentAnalytics";
// import PaymentHistory from "./pages/student/PaymentHistory";
// import MyProfile from "./pages/student/MyProfile";

// /* Student Full Screen Pages */
// import CourseDetail from "./pages/student/CourseDetail";
// import EnrollCourse from "./pages/student/EnrollCourse";
// import CoursePlayer from "./pages/student/CoursePlayer";
// import CertificatePage from "./pages/student/CertificatePage";

// /* Instructor Pages */
// import InstructorCourses from "./pages/instructor/MyCourses";
// import CreateCourse from "./pages/instructor/CreateCourse";
// import CourseStudents from "./pages/instructor/CourseStudents";
// import CourseAnalytics from "./pages/instructor/CourseAnalytics";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />

//       <div className="flex-1">
//         <Routes>

//           {/* Landing Page */}
//           <Route path="/" element={<LandingPage />} />

//           {/* Public Routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* ================= STUDENT ROUTES WITH SIDEBAR ================= */}
//           <Route
//             element={
//               <ProtectedRoute allowedRole="student">
//                 <StudentLayout />
//               </ProtectedRoute>
//             }
//           >
//             <Route path="/dashboard/student" element={<StudentDashboard />} />
//             <Route path="/student/my-courses" element={<MyCourses />} />
//             <Route path="/student/catalog" element={<CourseCatalog />} />
//             <Route path="/student/certificates" element={<MyCertificates />} />

//             {/* Advanced Student Features */}
//             <Route path="/student/analytics" element={<StudentAnalytics />} />
//             <Route path="/student/payments" element={<PaymentHistory />} />
//             <Route path="/student/profile" element={<MyProfile />} />
//           </Route>

//           {/* ================= STUDENT FULL-SCREEN ROUTES ================= */}
//           <Route
//             path="/course-details/:id"
//             element={
//               <ProtectedRoute allowedRole="student">
//                 <CourseDetail />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/enroll/:id"
//             element={
//               <ProtectedRoute allowedRole="student">
//                 <EnrollCourse />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/course/:id"
//             element={
//               <ProtectedRoute allowedRole="student">
//                 <CoursePlayer />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/certificate/:id"
//             element={
//               <ProtectedRoute allowedRole="student">
//                 <CertificatePage />
//               </ProtectedRoute>
//             }
//           />

//           {/* ================= INSTRUCTOR ROUTES ================= */}
//           <Route
//             path="/dashboard/instructor"
//             element={
//               <ProtectedRoute allowedRole="instructor">
//                 <InstructorDashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/instructor/my-courses"
//             element={
//               <ProtectedRoute allowedRole="instructor">
//                 <InstructorCourses />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/instructor/create-course"
//             element={
//               <ProtectedRoute allowedRole="instructor">
//                 <CreateCourse />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/instructor/course/:id/students"
//             element={
//               <ProtectedRoute allowedRole="instructor">
//                 <CourseStudents />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/instructor/analytics"
//             element={
//               <ProtectedRoute allowedRole="instructor">
//                 <CourseAnalytics />
//               </ProtectedRoute>
//             }
//           />

//           {/* ================= ADMIN ROUTE ================= */}
//           <Route
//             path="/dashboard/admin"
//             element={
//               <ProtectedRoute allowedRole="admin">
//                 <AdminDashboard />
//               </ProtectedRoute>
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<Navigate to="/" replace />} />

//         </Routes>
//       </div>
//     </div>
//   );
// }


// // import { Routes, Route, Navigate } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Login from "./pages/Login";
// // import Register from "./pages/Register";
// // import LandingPage from "./pages/LandingPage";
// // import ProtectedRoute from "./components/ProtectedRoute";

// // // Dashboards
// // import StudentDashboard from "./pages/StudentDashboard";
// // import InstructorDashboard from "./pages/InstructorDashboard";
// // import AdminDashboard from "./pages/AdminDashboard";

// // // Student Layout & Pages
// // import StudentLayout from "./layouts/StudentLayout";
// // import MyCourses from "./pages/student/MyCourses";
// // import CourseCatalog from "./pages/student/CourseCatalog";
// // import CourseDetail from "./pages/student/CourseDetail";
// // import EnrollCourse from "./pages/student/EnrollCourse";
// // import CoursePlayer from "./pages/student/CoursePlayer";
// // import CertificatePage from "./pages/student/CertificatePage";
// // import MyCertificates from "./pages/student/MyCertificates";

// // // 🔥 Advanced Student Pages
// // import StudentAnalytics from "./pages/student/StudentAnalytics";
// // import PaymentHistory from "./pages/student/PaymentHistory";

// // import MyProfile from "./pages/student/MyProfile";


// // // Instructor Pages
// // import InstructorCourses from "./pages/instructor/MyCourses";
// // import CreateCourse from "./pages/instructor/CreateCourse";
// // import CourseStudents from "./pages/instructor/CourseStudents";
// // import CourseAnalytics from "./pages/instructor/CourseAnalytics";

// // export default function App() {
// //   return (
// //     <div className="min-h-screen flex flex-col">
// //       <Navbar />

// //       <div className="flex-1">
// //         <Routes>
// //           {/* Landing Page */}
// //           <Route path="/" element={<LandingPage />} />

// //           {/* Public Routes */}
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/register" element={<Register />} />

// //           {/* ================= STUDENT ROUTES WITH SIDEBAR ================= */}
          
                          
          
// //           <Route
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <StudentLayout />
// //               </ProtectedRoute>
// //             }
// //           >
   
// //             <Route path="/dashboard/student" element={<StudentDashboard />} />
// //             <Route path="/student/my-courses" element={<MyCourses />} />
// //             <Route path="/student/catalog" element={<CourseCatalog />} />
// //             <Route path="/student/certificates" element={<MyCertificates />} />

// //             {/* 🔥 ADVANCED STUDENT FEATURES */}
// //             <Route path="/student/analytics" element={<StudentAnalytics />} />
// //             <Route path="/student/payments" element={<PaymentHistory />} />
// //             <Route path="/student/profile" element={<MyProfile />} />


// //           </Route>

// //           {/* STUDENT FULL-SCREEN ROUTES */}
// //           <Route
// //             path="/course-details/:id"
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <CourseDetail />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/enroll/:id"
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <EnrollCourse />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/course/:id"
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <CoursePlayer />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/certificate/:id"
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <CertificatePage />
// //               </ProtectedRoute>
// //             }
// //           />

// // <Route
// //       path="/student/profile"
// //             element={
// //               <ProtectedRoute allowedRole="student">
// //                 <MyProfile />
// //               </ProtectedRoute>
// //             }
// //           />

  


// //           {/* ================= INSTRUCTOR ROUTES ================= */}
// //           <Route
// //             path="/dashboard/instructor"
// //             element={
// //               <ProtectedRoute allowedRole="instructor">
// //                 <InstructorDashboard />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/instructor/my-courses"
// //             element={
// //               <ProtectedRoute allowedRole="instructor">
// //                 <InstructorCourses />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/instructor/create-course"
// //             element={
// //               <ProtectedRoute allowedRole="instructor">
// //                 <CreateCourse />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/instructor/course/:id/students"
// //             element={
// //               <ProtectedRoute allowedRole="instructor">
// //                 <CourseStudents />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route
// //             path="/instructor/analytics"
// //             element={
// //               <ProtectedRoute allowedRole="instructor">
// //                 <CourseAnalytics />
// //               </ProtectedRoute>
// //             }
// //           />

// //           {/* ================= ADMIN ROUTE ================= */}
// //           <Route
// //             path="/dashboard/admin"
// //             element={
// //               <ProtectedRoute allowedRole="admin">
// //                 <AdminDashboard />
// //               </ProtectedRoute>
// //             }
// //           />

// //           {/* Fallback */}
// //           <Route path="*" element={<Navigate to="/" replace />} />
// //         </Routes>
// //       </div>
// //     </div>
// //   );
// // }

// // // // import { Routes, Route, Navigate } from "react-router-dom";
// // // // import Navbar from "./components/Navbar";
// // // // import Login from "./pages/Login";
// // // // import Register from "./pages/Register";
// // // // import LandingPage from "./pages/LandingPage";
// // // // import ProtectedRoute from "./components/ProtectedRoute";

// // // // // Dashboards
// // // // import StudentDashboard from "./pages/StudentDashboard";
// // // // import InstructorDashboard from "./pages/InstructorDashboard";
// // // // import AdminDashboard from "./pages/AdminDashboard";

// // // // // Student Layout & Pages
// // // // import StudentLayout from "./layouts/StudentLayout";
// // // // import MyCourses from "./pages/student/MyCourses";
// // // // import CourseCatalog from "./pages/student/CourseCatalog";
// // // // import CourseDetail from "./pages/student/CourseDetail";
// // // // import EnrollCourse from "./pages/student/EnrollCourse";
// // // // import CoursePlayer from "./pages/student/CoursePlayer";
// // // // import CertificatePage from "./pages/student/CertificatePage";
// // // // import MyCertificates from "./pages/student/MyCertificates";

// // // // // Instructor Pages
// // // // import InstructorCourses from "./pages/instructor/MyCourses";
// // // // import CreateCourse from "./pages/instructor/CreateCourse";
// // // // import CourseStudents from "./pages/instructor/CourseStudents";
// // // // import CourseAnalytics from "./pages/instructor/CourseAnalytics";

// // // // export default function App() {
// // // //   return (
// // // //     <div className="min-h-screen flex flex-col">
// // // //       <Navbar />

// // // //       <div className="flex-1">
// // // //         <Routes>
// // // //           {/* Landing Page */}
// // // //           <Route path="/" element={<LandingPage />} />

// // // //           {/* Public Routes */}
// // // //           <Route path="/login" element={<Login />} />
// // // //           <Route path="/register" element={<Register />} />

// // // //           {/* ================= STUDENT ROUTES WITH SIDEBAR ================= */}
// // // //           <Route
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <StudentLayout />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           >
// // // //             <Route path="/dashboard/student" element={<StudentDashboard />} />
// // // //             <Route path="/student/my-courses" element={<MyCourses />} />
// // // //             <Route path="/student/catalog" element={<CourseCatalog />} />
// // // //             <Route path="/student/certificates" element={<MyCertificates />} />
// // // //           </Route>

// // // //           {/* STUDENT FULL-SCREEN ROUTES (NO SIDEBAR) */}
// // // //           <Route
// // // //             path="/course-details/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CourseDetail />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/enroll/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <EnrollCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/course/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CoursePlayer />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/certificate/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CertificatePage />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* ================= INSTRUCTOR ROUTES ================= */}
// // // //           <Route
// // // //             path="/dashboard/instructor"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/my-courses"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorCourses />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/create-course"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CreateCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/course/:id/students"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseStudents />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/analytics"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseAnalytics />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* ================= ADMIN ROUTE ================= */}
// // // //           <Route
// // // //             path="/dashboard/admin"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="admin">
// // // //                 <AdminDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Fallback */}
// // // //           <Route path="*" element={<Navigate to="/" replace />} />
// // // //         </Routes>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }


// // // //---------------------------------------------------------------------------
// // // // import { Routes, Route, Navigate } from "react-router-dom";
// // // // import Navbar from "./components/Navbar";
// // // // import Login from "./pages/Login";
// // // // import Register from "./pages/Register";
// // // // import StudentDashboard from "./pages/StudentDashboard";
// // // // import InstructorDashboard from "./pages/InstructorDashboard";
// // // // import AdminDashboard from "./pages/AdminDashboard";
// // // // import ProtectedRoute from "./components/ProtectedRoute";
// // // // import LandingPage from "./pages/LandingPage";

// // // // // Student Pages
// // // // import MyCourses from "./pages/student/MyCourses";
// // // // import CourseCatalog from "./pages/student/CourseCatalog";
// // // // import CourseDetail from "./pages/student/CourseDetail";
// // // // import EnrollCourse from "./pages/student/EnrollCourse";
// // // // import CoursePlayer from "./pages/student/CoursePlayer";
// // // // import CertificatePage from "./pages/student/CertificatePage";
// // // // import MyCertificates from "./pages/student/MyCertificates";

// // // // // Instructor Pages
// // // // import InstructorCourses from "./pages/instructor/MyCourses";
// // // // import CreateCourse from "./pages/instructor/CreateCourse";
// // // // import CourseStudents from "./pages/instructor/CourseStudents";
// // // // import CourseAnalytics from "./pages/instructor/CourseAnalytics";

// // // // export default function App() {
// // // //   return (
// // // //     <div className="min-h-screen flex flex-col">
// // // //       <Navbar />

// // // //       <div className="flex-1">
// // // //         <Routes>
// // // //           {/* Landing Page */}
// // // //           <Route path="/" element={<LandingPage />} />

// // // //           {/* Public Routes */}
// // // //           <Route path="/login" element={<Login />} />
// // // //           <Route path="/register" element={<Register />} />

// // // //           {/* Student Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/student"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <StudentDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Instructor Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/instructor"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Admin Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/admin"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="admin">
// // // //                 <AdminDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Student Routes */}
// // // //           <Route
// // // //             path="/student/my-courses"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <MyCourses />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/student/catalog"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CourseCatalog />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/course-details/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CourseDetail />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/enroll/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <EnrollCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/course/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CoursePlayer />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/certificate/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CertificatePage />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/student/certificates"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <MyCertificates />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Instructor Routes */}
// // // //           <Route
// // // //             path="/instructor/my-courses"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorCourses />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/create-course"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CreateCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/course/:id/students"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseStudents />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/analytics"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseAnalytics />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Fallback */}
// // // //           <Route path="*" element={<Navigate to="/" replace />} />
// // // //         </Routes>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // // //----------------------------------------------------------------------------
// // // // import { Routes, Route, Navigate } from "react-router-dom";
// // // // import Navbar from "./components/Navbar";
// // // // import Login from "./pages/Login";
// // // // import Register from "./pages/Register";
// // // // import StudentDashboard from "./pages/StudentDashboard";
// // // // import InstructorDashboard from "./pages/InstructorDashboard";
// // // // import AdminDashboard from "./pages/AdminDashboard";
// // // // import ProtectedRoute from "./components/ProtectedRoute";

// // // // import MyCourses from "./pages/student/MyCourses";
// // // // import CourseCatalog from "./pages/student/CourseCatalog";
// // // // import CourseDetail from "./pages/student/CourseDetail";
// // // // import EnrollCourse from "./pages/student/EnrollCourse";
// // // // import CoursePlayer from "./pages/student/CoursePlayer";
// // // // import CertificatePage from "./pages/student/CertificatePage";
// // // // import MyCertificates from "./pages/student/MyCertificates";

// // // // import InstructorCourses from "./pages/instructor/MyCourses";
// // // // import CreateCourse from "./pages/instructor/CreateCourse";
// // // // import CourseStudents from "./pages/instructor/CourseStudents";
// // // // import CourseAnalytics from "./pages/instructor/CourseAnalytics";




// // // // function HomeRedirect() {
// // // //   return <Navigate to="/login" replace />;
// // // // }

// // // // export default function App() {
// // // //   return (
// // // //     <div className="min-h-screen flex flex-col">
// // // //       <Navbar />

// // // //       <div className="flex-1">
// // // //         <Routes>
// // // //           {/* Public Routes */}
// // // //           <Route path="/" element={<HomeRedirect />} />
// // // //           <Route path="/login" element={<Login />} />
// // // //           <Route path="/register" element={<Register />} />

// // // //           {/* Student Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/student"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <StudentDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Instructor Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/instructor"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Admin Dashboard */}
// // // //           <Route
// // // //             path="/dashboard/admin"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="admin">
// // // //                 <AdminDashboard />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Student Routes */}
// // // //           <Route
// // // //             path="/student/my-courses"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <MyCourses />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/student/catalog"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CourseCatalog />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/course-details/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CourseDetail />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/enroll/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <EnrollCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/course/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CoursePlayer />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/certificate/:id"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <CertificatePage />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/student/certificates"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="student">
// // // //                 <MyCertificates />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Instructor Routes */}
// // // //           <Route
// // // //             path="/instructor/my-courses"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <InstructorCourses />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/create-course"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CreateCourse />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/course/:id/students"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseStudents />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           <Route
// // // //             path="/instructor/analytics"
// // // //             element={
// // // //               <ProtectedRoute allowedRole="instructor">
// // // //                 <CourseAnalytics />
// // // //               </ProtectedRoute>
// // // //             }
// // // //           />

// // // //           {/* Fallback */}
// // // //           <Route path="*" element={<Navigate to="/login" replace />} />
// // // //         </Routes>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

