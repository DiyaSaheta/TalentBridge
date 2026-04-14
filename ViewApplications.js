import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ViewApplications() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    setJob({
      id: jobId,
      title: 'Frontend Developer',
      location: 'New York, NY'
    });

    setApplications([
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        experience: '3 years',
        skills: 'React, JavaScript, CSS',
        education: 'B.Tech Computer Science',
        appliedDate: '2024-01-16',
        coverLetter: 'I am passionate about frontend development...',
        status: 'pending'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        experience: '5 years',
        skills: 'React, Node.js, TypeScript',
        education: 'M.Tech Computer Science',
        appliedDate: '2024-01-15',
        coverLetter: 'With 5 years of experience...',
        status: 'pending'
      }
    ]);
  }, [jobId]);

  const handleStatusChange = (applicationId, newStatus) => {
    setApplications(applications.map(app => 
      app.id === applicationId ? {...app, status: newStatus} : app
    ));
  };

  if (!job) return <div>Loading...</div>;

  return (
    <div className="container">
      <div className="dashboard">
        
        {/* HEADER */}
        <div className="dashboard-header">
          <h1>Applications for {job.title}</h1>
          <button 
            onClick={() => navigate('/employer/dashboard')} 
            className="back-btn"
          >
            Back to Dashboard
          </button>
        </div>

        {/* APPLICATIONS */}
        <div className="applications-list">
          {applications.map(app => (
            <div key={app.id} className="application-card">
              
              <h3>{app.name}</h3>

              <div className="info-grid">
                <p><strong>Email:</strong> {app.email}</p>
                <p><strong>Experience:</strong> {app.experience}</p>
                <p><strong>Skills:</strong> {app.skills}</p>
                <p><strong>Education:</strong> {app.education}</p>
                <p><strong>Applied:</strong> {app.appliedDate}</p>
              </div>

              <div className="cover-letter">
                <strong>Cover Letter:</strong>
                <p>{app.coverLetter}</p>
              </div>

              <span className={`status ${app.status}`}>
                {app.status}
              </span>

              <div className="action-buttons">
                <button 
                  className="action-btn accept"
                  onClick={() => handleStatusChange(app.id, 'accepted')}
                >
                  Accept
                </button>

                <button 
                  className="action-btn reject"
                  onClick={() => handleStatusChange(app.id, 'rejected')}
                >
                  Reject
                </button>

                <button className="action-btn view">
                  Resume
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* CSS */}
      <style>{`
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

        /* HEADER */
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .dashboard-header h1 {
          color: #333;
        }

        .back-btn {
          background: #6c757d;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 6px;
          cursor: pointer;
        }

        .back-btn:hover {
          background: #5a6268;
        }

        /* LIST */
        .applications-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }

        /* CARD */
        .application-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          transition: 0.3s;
        }

        .application-card:hover {
          transform: translateY(-5px);
        }

        .application-card h3 {
          margin-bottom: 10px;
          color: #333;
        }

        /* INFO GRID */
        .info-grid {
          font-size: 13px;
          color: #555;
          display: grid;
          gap: 5px;
        }

        /* COVER LETTER */
        .cover-letter {
          margin-top: 10px;
          font-size: 13px;
          color: #666;
        }

        .cover-letter p {
          margin-top: 5px;
        }

        /* STATUS */
        .status {
          display: inline-block;
          margin-top: 12px;
          padding: 5px 12px;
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

        /* BUTTONS */
        .action-buttons {
          display: flex;
          gap: 8px;
          margin-top: 15px;
        }

        .action-btn {
          flex: 1;
          padding: 8px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }

        .action-btn.accept {
          background: #28a745;
          color: white;
        }

        .action-btn.reject {
          background: #dc3545;
          color: white;
        }

        .action-btn.view {
          background: #007bff;
          color: white;
        }

        .action-btn:hover {
          opacity: 0.9;
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </div>
  );
}

export default ViewApplications;