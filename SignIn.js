import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignIn({ userRole, setIsAuthenticated }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    console.log('Sign in attempt:', { ...formData, role: userRole });

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const user = await res.json();

    if (!user || user.error) {
      alert("Invalid Credentials");
      return;
    }

    // Store user
    localStorage.setItem("user", JSON.stringify(user));

    // Mock authentication
    setIsAuthenticated(true);

    // Role-based redirect
    if (userRole === 'jobseeker') {
      navigate('/jobseeker/dashboard');
    } else {
      navigate('/employer/dashboard');
    }
  };

  // Inject CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .auth-container {
        min-height: 100vh;
        background: linear-gradient(135deg, #667eea, #764ba2);
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }

      .auth-form {
        background: white;
        padding: 40px;
        border-radius: 15px;
        width: 350px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        text-align: center;
      }

      .auth-form h2 {
        margin-bottom: 25px;
        color: #333;
      }

      .form-group {
        text-align: left;
        margin-bottom: 20px;
      }

      .form-group label {
        display: block;
        margin-bottom: 5px;
        font-size: 14px;
        color: #555;
      }

      .form-group input {
        width: 100%;
        padding: 10px;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 14px;
        outline: none;
        transition: border 0.3s ease;
      }

      .form-group input:focus {
        border-color: #667eea;
      }

      .auth-button {
        width: 100%;
        padding: 12px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        cursor: pointer;
        transition: background 0.3s ease;
      }

      .auth-button:hover {
        background: #5a67d8;
      }

      .auth-link {
        margin-top: 15px;
        font-size: 14px;
      }

      .auth-link a {
        color: #667eea;
        text-decoration: none;
        font-weight: 500;
      }

      .auth-link a:hover {
        text-decoration: underline;
      }

      @media (max-width: 480px) {
        .auth-form {
          width: 90%;
          padding: 25px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>
          Sign In as {userRole === 'jobseeker' ? 'Job Seeker' : 'Employer'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Sign In
          </button>

          <div className="auth-link">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignIn;