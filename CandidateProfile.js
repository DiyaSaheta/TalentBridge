import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CandidateProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      dateOfBirth: '',
      profilePicture: null,
      profilePictureUrl: ''
    },
    professionalInfo: {
      currentTitle: '',
      experience: '',
      currentSalary: '',
      noticePeriod: '',
      preferredLocations: []
    },
    education: [],
    workExperience: [],
    skills: [],
    certifications: [],
    languages: [],
    socialLinks: {
      linkedin: '',
      github: '',
      portfolio: ''
    },
    resume: null,
    resumeUrl: '',
    coverLetter: '',
    aboutMe: ''
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem('candidateProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleChange = (section, field, value) => {
    setProfile({
      ...profile,
      [section]: {
        ...profile[section],
        [field]: value
      }
    });
  };

  const saveProfile = () => {
    localStorage.setItem('candidateProfile', JSON.stringify(profile));
    alert('Profile saved successfully!');
    setIsEditing(false);
  };

  return (
    <div className="profile-container">

      {/* HEADER */}
      <div className="profile-header">
        <h1>My Profile</h1>

        <div className="actions">
          <button onClick={() => setIsEditing(!isEditing)} className="edit-btn">
            {isEditing ? "Cancel" : "Edit"}
          </button>

          {isEditing && (
            <button onClick={saveProfile} className="save-btn">
              Save
            </button>
          )}
        </div>
      </div>

      {/* TABS */}
      <div className="tabs">
        {["personal","professional","education","experience","skills","resume"].map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="content">

        {/* PERSONAL */}
        {activeTab === "personal" && (
          <div className="section">
            <div className="profile-pic">
              {profile.personalInfo.profilePictureUrl ? (
                <img src={profile.personalInfo.profilePictureUrl} alt="profile"/>
              ) : (
                <div className="avatar">
                  {profile.personalInfo.fullName?.charAt(0) || "U"}
                </div>
              )}
            </div>

            <div className="grid">
              <input
                placeholder="Full Name"
                value={profile.personalInfo.fullName}
                disabled={!isEditing}
                onChange={(e)=>handleChange("personalInfo","fullName",e.target.value)}
              />

              <input
                placeholder="Email"
                value={profile.personalInfo.email}
                disabled={!isEditing}
                onChange={(e)=>handleChange("personalInfo","email",e.target.value)}
              />

              <input
                placeholder="Phone"
                value={profile.personalInfo.phone}
                disabled={!isEditing}
                onChange={(e)=>handleChange("personalInfo","phone",e.target.value)}
              />

              <input
                placeholder="Location"
                value={profile.personalInfo.location}
                disabled={!isEditing}
                onChange={(e)=>handleChange("personalInfo","location",e.target.value)}
              />
            </div>

            <textarea
              placeholder="About Me"
              value={profile.aboutMe}
              disabled={!isEditing}
              onChange={(e)=>setProfile({...profile, aboutMe:e.target.value})}
            />
          </div>
        )}

        {/* PROFESSIONAL */}
        {activeTab === "professional" && (
          <div className="section grid">
            <input placeholder="Job Title"
              value={profile.professionalInfo.currentTitle}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","currentTitle",e.target.value)}
            />

            <input placeholder="Experience"
              value={profile.professionalInfo.experience}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","experience",e.target.value)}
            />

            <input placeholder="Salary"
              value={profile.professionalInfo.currentSalary}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","currentSalary",e.target.value)}
            />
          </div>
        )}

        {activeTab === "education" && (
          <div className="section">
            <input placeholder="Degree"
              value={profile.professionalInfo.currentTitle}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","currentTitle",e.target.value)}
            />

            <input placeholder="Experience"
              value={profile.professionalInfo.experience}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","experience",e.target.value)}
            />

            <input placeholder="Salary"
              value={profile.professionalInfo.currentSalary}
              disabled={!isEditing}
              onChange={(e)=>handleChange("professionalInfo","currentSalary",e.target.value)}
            />
            {profile.education.length === 0 ? (
              <p>No education added</p>
            ) : (
            profile.education.map((edu, i) => (
              <div key={i} className="card">
                <h4>{edu.degree}</h4>
                <p>{edu.institution}</p>
                <p>{edu.year}</p>
              </div>
            ))
          )}
          </div>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <div className="section">
            <div className="tags">
              {profile.skills.map((s,i)=>(
                <span key={i} className="tag">{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* RESUME */}
        {activeTab === "resume" && (
          <div className="section">
            <p>No resume uploaded</p>
          </div>
        )}

      </div>

      {/* CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #f4f6f9;
        }

        .profile-container {
          max-width: 1100px;
          margin: auto;
          padding: 20px;
        }

        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .actions button {
          margin-left: 10px;
          padding: 8px 14px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .edit-btn {
          background: #ffc107;
        }

        .save-btn {
          background: #28a745;
          color: white;
        }

        .tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .tab {
          padding: 8px 14px;
          border: none;
          background: #ddd;
          border-radius: 6px;
          cursor: pointer;
        }

        .tab.active {
          background: #4facfe;
          color: white;
        }

        .content {
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .section {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px,1fr));
          gap: 15px;
        }

        input, textarea {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          width: 100%;
        }

        textarea {
          resize: none;
        }

        .profile-pic {
          text-align: center;
        }

        .profile-pic img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
        }

        .avatar {
          width: 100px;
          height: 100px;
          background: #4facfe;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          border-radius: 50%;
          margin: auto;
        }

        .tags {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .tag {
          background: #4facfe;
          color: white;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
        }

        @media(max-width:768px){
          .profile-header{
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </div>
  );
}

export default CandidateProfile;