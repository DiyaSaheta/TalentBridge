import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  const [formData, setFormData] = useState({
    coverLetter: '',
    expectedSalary: '',
    startDate: '',
    additionalInfo: ''
  });

  useEffect(() => {
    console.log("Job ID:", jobId); // DEBUG

    setJob({
      id: jobId,
      title: 'the job',
      company: '',
      location: 'Ahmedabad'
    });
  }, [jobId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Application submitted:', { jobId, ...formData });
    navigate('/jobseeker/dashboard');
  };

  // Inject CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      body {
        font-family: Arial, sans-serif;
        background: #f4f6f9;
        margin: 0;
      }

      .container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
      }

      .auth-form {
        background: white;
        padding: 30px;
        border-radius: 12px;
        width: 600px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
      }

      h2 {
        margin-bottom: 10px;
      }

      .form-group {
        margin-bottom: 15px;
      }

      .form-group label {
        display: block;
        margin-bottom: 5px;
      }

      input, textarea {
        width: 100%;
        padding: 10px;
        border-radius: 6px;
        border: 1px solid #ccc;
      }

      .auth-button {
        width: 100%;
        padding: 12px;
        background: #4facfe;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
      }

      .auth-button:hover {
        background: #007bff;
      }
    `;
    document.head.appendChild(style);

    return () => document.head.removeChild(style);
  }, []);

  if (!job) return <h2 style={{textAlign: 'center'}}>Loading...</h2>;

  return (
    <div className="container">
      <div className="auth-form">
        <h2>Apply for {job.title}</h2>
        <p style={{ color: '#666' }}>
          {job.company} - {job.location}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Cover Letter</label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Expected Salary</label>
            <input
              type="text"
              name="expectedSalary"
              value={formData.expectedSalary}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Additional Info</label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <button type="submit" className="auth-button">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyJob;