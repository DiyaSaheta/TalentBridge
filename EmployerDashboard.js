import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployerDashboard() {
  const navigate = useNavigate();
  const [postedJobs, setPostedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');

  useEffect(() => {

  //fetch("http://localhost:5000/api/jobs")
    //.then(res => res.json())
    //.then(data => {
      //const myJobs = data.filter(job => job.recruiterId === user._id);
      //setPostedJobs(myJobs);
    //});

    const fetchJobs = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await fetch("http://localhost:5000/api/jobs");
      const data = await res.json();

      console.log("All Jobs:", data); // debug

      // ✅ FIXED FILTER
      const myJobs = data.filter(job => 
        job.recruiterId?.toString() === user._id
      );

      console.log("My Jobs:", myJobs); // debug

      setPostedJobs(myJobs);

    } catch (err) {
      console.error(err);
    }
  };
  fetchJobs();

  fetch("http://localhost:5000/api/applications")
    .then(res => res.json())
    .then(data => setApplications(data));
  }, []);

  const handlePostJob = () => navigate('/employer/post-job');
  const handleViewApplications = (jobId) => navigate(`/employer/applications/${jobId}`);
  const handleLogout = () => navigate('/');

  // Inject CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      body {
        margin: 0;
        font-family: 'Segoe UI', sans-serif;
        background: #f4f6f9;
      }

      .container {
        padding: 20px;
      }

      .dashboard {
        max-width: 1100px;
        margin: auto;
      }

      .dashboard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }

      .dashboard-header h1 {
        color: #333;
      }

      .logout-btn {
        background: #ff4d4d;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 6px;
        cursor: pointer;
      }

      .logout-btn:hover {
        background: #e60000;
      }

      .dashboard-actions {
        margin-bottom: 20px;
      }

      .auth-button {
        background: #4facfe;
        color: white;
        padding: 10px 18px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
      }

      .auth-button:hover {
        background: #007bff;
      }

      .dashboard-tabs {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
      }

      .tab-btn {
        padding: 10px 20px;
        border: none;
        background: #ddd;
        cursor: pointer;
        border-radius: 6px;
      }

      .tab-btn.active {
        background: #4facfe;
        color: white;
      }

      .job-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 20px;
      }

      .job-card {
        background: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 6px 15px rgba(0,0,0,0.1);
        transition: transform 0.2s;
      }

      .job-card:hover {
        transform: translateY(-5px);
      }

      .job-card h3 {
        margin-bottom: 10px;
      }

      .location, .applicant-info {
        font-size: 14px;
        color: #666;
      }

      .apply-btn {
        background: #4facfe;
        color: white;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
        width: 100%;
      }

      .apply-btn:hover {
        background: #007bff;
      }

      .applications-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .application-card {
        background: white;
        padding: 15px;
        border-radius: 10px;
        box-shadow: 0 5px 12px rgba(0,0,0,0.1);
      }

      .application-card h4 {
        margin-bottom: 5px;
      }

      .status {
        display: inline-block;
        margin-top: 8px;
        padding: 5px 10px;
        border-radius: 5px;
        font-size: 12px;
        color: white;
      }

      .status.pending {
        background: orange;
      }

      .status.accepted {
        background: green;
      }

      .status.rejected {
        background: red;
      }

      .action-buttons {
        display: flex;
        gap: 10px;
        margin-top: 10px;
        flex-wrap: wrap;
      }

      .action-btn {
        flex: 1;
        padding: 8px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 13px;
      }

      .action-btn.view {
        background: #6c757d;
        color: white;
      }

      .action-btn.accept {
        background: #28a745;
        color: white;
      }

      .action-btn.reject {
        background: #dc3545;
        color: white;
      }

      .action-btn:hover {
        opacity: 0.9;
      }

      @media (max-width: 768px) {
        .dashboard-header {
          flex-direction: column;
          gap: 10px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Recruiter Dashboard</h1>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>

        <div className="dashboard-actions">
          <button onClick={handlePostJob} className="auth-button">
            Post New Job
          </button>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            Posted Jobs
          </button>
          <button
            className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Recent Applications
          </button>
        </div>

        {activeTab === 'jobs' && (
          <div className="job-grid">
            {postedJobs.map(job => (
              <div key={job._id} className="job-card">
                <h3>{job.title}</h3>
                <div className="location">{job.location}</div>
                <div className="applicant-info">Applicants: {job.applicants}</div>
                <div className="applicant-info">Posted: {job.postedDate}</div>
                <button
                  onClick={() => handleViewApplications(job.id)}
                  className="apply-btn"
                  style={{ marginTop: '10px' }}
                >
                  View Applications ({job.applicants})
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="applications-list">
            {applications.map(app => (
              <div key={app.id} className="application-card">
                <h4>{app.jobTitle}</h4>
                <div className="applicant-info"><strong>Name:</strong> {app.applicantName}</div>
                <div className="applicant-info"><strong>Email:</strong> {app.email}</div>
                <div className="applicant-info"><strong>Experience:</strong> {app.experience}</div>
                <div className="applicant-info"><strong>Applied:</strong> {app.appliedDate}</div>

                <span className={`status ${app.status}`}>
                  {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                </span>

                <div className="action-buttons">
                  <button className="action-btn view">View Resume</button>
                  <button className="action-btn accept">Accept</button>
                  <button className="action-btn reject">Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployerDashboard;