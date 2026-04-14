import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import RoleSelection from "./pages/RoleSelection";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import EmployerDashboard from "./pages/EmployerDashboard";
import PostJob from "./pages/PostJob";
import ViewApplications from "./pages/ViewApplications";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import ApplyJob from "./pages/ApplyJob";
import CandidateProfile from "./pages/CandidateProfile";
import VideoCall from "./pages/VideoCall";

function App() {
  const [userRole, setUserRole] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoleSelection setUserRole={setUserRole} />} />
        <Route path="/signin" element={<SignIn userRole={userRole} setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/signup" element={<SignUp userRole={userRole} />} />
        <Route path="/employer/dashboard" element={isAuthenticated && userRole === "employer" ? <EmployerDashboard /> : <Navigate to="/" />} />
        <Route path="/employer/post-job" element={<PostJob />} />
        <Route path="/employer/applications/:applicationId" element={<ViewApplications />} />
        <Route path="/jobseeker/dashboard" element={isAuthenticated && userRole === "jobseeker" ? <JobSeekerDashboard /> : <Navigate to="/" />} />
        <Route path="/jobseeker/apply/:jobId" element={<ApplyJob />} />
        <Route path="/jobseeker/candidateprofile" element={<CandidateProfile />} />
        <Route path="/video-call/:roomId" element={<VideoCall />} />
      </Routes>
    </Router>
  );
}

export default App;