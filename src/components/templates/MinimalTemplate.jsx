import React from 'react';
import './TemplateStyles.css';

const MinimalTemplate = ({ data, onEdit }) => {
  const { personalInfo, professionalSummary, experience, education, skills, certifications } = data;
  
  const renderSkillsList = () => {
    if (!skills) return [];
    return skills.split(',').map(skill => skill.trim());
  };

  return (
    <div className="minimal-template">
      <button onClick={onEdit} className="edit-btn">
        <i className="fas fa-edit"></i> Edit Information
      </button>
      
      <div className="minimal-header">
        <h1>{personalInfo.fullName || 'Your Name'}</h1>
        <div className="minimal-contact">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.address && <span>• {personalInfo.address}</span>}
        </div>
        <div className="minimal-links">
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio}</span>}
        </div>
      </div>
      
      <div className="minimal-body">
        {professionalSummary && (
          <div className="minimal-section">
            <h2>Summary</h2>
            <p>{professionalSummary}</p>
          </div>
        )}
        
        {experience && (
          <div className="minimal-section">
            <h2>Experience</h2>
            {experience.split('\n').map((exp, idx) => (
              exp.trim() && <p key={idx}>{exp}</p>
            ))}
          </div>
        )}
        
        {education && (
          <div className="minimal-section">
            <h2>Education</h2>
            {education.split('\n').map((edu, idx) => (
              edu.trim() && <p key={idx}>{edu}</p>
            ))}
          </div>
        )}
        
        {skills && (
          <div className="minimal-section">
            <h2>Skills</h2>
            <p>{renderSkillsList().join(' • ')}</p>
          </div>
        )}
        
        {certifications && (
          <div className="minimal-section">
            <h2>Certifications</h2>
            {certifications.split('\n').map((cert, idx) => (
              cert.trim() && <p key={idx}>{cert}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MinimalTemplate;