import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function JobSeekerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/jobs");
      const data = await res.json();
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const joinInterview = (jobId) => {
    navigate(`/video-call/${jobId}`);
  };

  const goToProfile = () => {
    navigate("/jobseeker/candidateprofile");
    setShowDropdown(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      
      {/* HEADER */}
      <div className="header">
        <h1>Job Seeker Dashboard</h1>

        <div className="profile-section">
          <div
            className="profile-info"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <span className="username">{user?.name || "User"}</span>
          </div>

          {showDropdown && (
            <div className="dropdown">
              <button className="profile-btn" onClick={goToProfile}>Profile</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      {/* JOBS */}
      {jobs.length === 0 ? (
        <p className="no-jobs">No jobs available</p>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job._id} className="job-card">
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <p className="location">{job.location}</p>

              <div className="btn-group">
                <button
                  className="apply-btn"
                  onClick={() =>
                    navigate(`/jobseeker/apply/${job._id}`)
                  }
                >
                  Apply
                </button>

                <button
                  className="interview-btn"
                  onClick={() => joinInterview(job._id)}
                >
                  Join Interview🎥
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #f4f6f9;
        }

        .dashboard-container {
          max-width: 1100px;
          margin: auto;
          padding: 20px;
        }

        /* HEADER */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
          padding-bottom: 10px;
          border-bottom: 1px solid #ddd;
        }

        .header h1 {
          margin: 0;
          color: #333;
        }

        /* PROFILE */
        .profile-section {
          position: relative;
        }

        .profile-info {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .avatar {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #4facfe;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .username {
          font-size: 14px;
          color: #333;
        }

        .dropdown {
          position: absolute;
          top: 45px;
          right: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.15);
          padding: 10px;
          min-width: 120px;
          z-index: 100;
        }

        .dropdown button {
          width: 100%;
          padding: 8px;
          border: none;
          background: #ff4d4d;
          color: white;
          border-radius: 6px;
          margin-bottom: 5px;
          cursor: pointer;
        }

        .dropdown button:hover {
          background: #e60000;
        }

        .profile-btn {
          background: #4facfe;
          color: white;
        }

        .profile-btn:hover {
          background: #007bff;
        }

        .logout-btn {
          background: #ff4d4d;
          color: white;
        }

        .logout-btn:hover {
          background: #e60000;
        }

        /* JOBS */
        .no-jobs {
          text-align: center;
          color: #777;
        }

        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 30px;
        }

        .job-card {
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 5px 12px rgba(0,0,0,0.1);
          transition: 0.2s;
        }

        .job-card:hover {
          transform: translateY(-4px);
        }

        .job-card h3 {
          font-size: 16px;
          margin: 0;
          color: #333;
        }

        .company {
          font-size: 13px;
          color: #555;
          margin-top: 5px;
        }

        .location {
          font-size: 12px;
          color: #777;
          margin-top: 3px;
        }

        .btn-group {
          display: flex;
          gap: 8px;
          margin-top: 12px;
        }

        .btn-group button {
          flex: 1;
          padding: 6px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }

        .apply-btn {
          background: #4facfe;
          color: white;
        }

        .apply-btn:hover {
          background: #007bff;
        }

        .chat-btn {
          background: #4facfe;
          color: white;
        }

        .chat-btn:hover {
          background: #007bff;
        }

        .interview-btn {
          background: #28a745;
          color: white;
          width: 40px;
        }

        .interview-btn:hover {
          background: #218838;
        }

        @media (max-width: 768px) {
          .jobs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default JobSeekerDashboard;