import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function PostJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'full-time',
    salary: '',
    description: '',
    requirements: '',
    benefits: '',
    deadline: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    //console.log('Job posted:', formData);
    //navigate('/employer/dashboard');

    try {
    const user = JSON.parse(localStorage.getItem("user"));

    const res = await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: formData.title,
        company: user.name, // or companyName if you stored it
        location: formData.location,
        description: formData.description,
        salary: formData.salary,
        recruiterId: user._id
      })
    });

    const data = await res.json();
    console.log("Saved Job:", data);

    alert("Job Posted Successfully!");
    navigate('/employer/dashboard');

  } catch (err) {
    console.error(err);
    alert("Error posting job");
  }
  };

  // Inject CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      body {
        margin: 0;
        font-family: 'Segoe UI', sans-serif;
        background: linear-gradient(135deg, #667eea, #764ba2);
      }

      .container {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
        min-height: 100vh;
      }

      .auth-form {
        background: white;
        padding: 30px;
        border-radius: 12px;
        width: 600px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      }

      h2 {
        text-align: center;
        margin-bottom: 20px;
        color: #333;
      }

      .form-group {
        margin-bottom: 15px;
      }

      .form-group label {
        display: block;
        margin-bottom: 6px;
        font-size: 14px;
        color: #555;
      }

      .form-group input,
      .form-group select,
      .form-group textarea {
        width: 100%;
        padding: 10px;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 14px;
        outline: none;
        transition: border 0.3s ease;
      }

      .form-group input:focus,
      .form-group select:focus,
      .form-group textarea:focus {
        border-color: #4facfe;
      }

      textarea {
        resize: vertical;
      }

      .auth-button {
        width: 100%;
        padding: 12px;
        background: #4facfe;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        cursor: pointer;
        margin-top: 10px;
        transition: background 0.3s ease;
      }

      .auth-button:hover {
        background: #007bff;
      }

      @media (max-width: 768px) {
        .auth-form {
          width: 95%;
          padding: 20px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="container">
      <div className="auth-form">
        <h2>Post a New Job</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Department</label>
            <input type="text" name="department" value={formData.department} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Job Type</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
          </div>

          <div className="form-group">
            <label>Salary Range</label>
            <input type="text" name="salary" value={formData.salary} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Job Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required />
          </div>

          <div className="form-group">
            <label>Requirements</label>
            <textarea name="requirements" value={formData.requirements} onChange={handleChange} rows="3" required />
          </div>

          <div className="form-group">
            <label>Benefits</label>
            <textarea name="benefits" value={formData.benefits} onChange={handleChange} rows="3" />
          </div>

          <div className="form-group">
            <label>Application Deadline</label>
            <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required />
          </div>

          <button type="submit" className="auth-button">
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;