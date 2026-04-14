import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function RoleSelection({ setUserRole }) {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setUserRole(role);
    navigate('/signin');
  };

  // Inject CSS into document
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .role-selection {
        min-height: 100vh;
        background: linear-gradient(135deg, #4facfe, #00f2fe);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }

      .title {
        color: white;
        margin-bottom: 40px;
        font-size: 2.5rem;
        font-weight: bold;
      }

      .role-cards {
        display: flex;
        gap: 40px;
        flex-wrap: wrap;
        justify-content: center;
      }

      .role-card {
        background: white;
        padding: 30px;
        width: 280px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .role-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      }

      .role-icon {
        font-size: 50px;
        margin-bottom: 15px;
      }

      .role-card h2 {
        margin-bottom: 10px;
        color: #333;
      }

      .role-card p {
        font-size: 14px;
        color: #666;
        margin-bottom: 20px;
      }

      .role-card button {
        background: #4facfe;
        color: white;
        border: none;
        padding: 12px 18px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        transition: background 0.3s ease;
      }

      .role-card button:hover {
        background: #007bff;
      }

      @media (max-width: 768px) {
        .role-cards {
          flex-direction: column;
          gap: 20px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="role-selection">
      <h1>Welcome to JobPortal</h1>
      <div className="role-cards">
        <div className="role-card">
          <div className="role-icon">👨‍💼</div>
          <h2>Job Seeker</h2>
          <p>Find your dream job and apply to thousands of positions</p>
          <button onClick={() => handleRoleSelect('jobseeker')}>
            Continue as Job Seeker
          </button>
        </div>
        
        <div className="role-card">
          <div className="role-icon">🏢</div>
          <h2>Employer</h2>
          <p>Post jobs and find the best talent for your company</p>
          <button onClick={() => handleRoleSelect('employer')}>
            Continue as Employer
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;