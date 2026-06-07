import React from 'react';
import './TemplateStyles.css';

const ModernTemplate = ({ data, onEdit }) => {
  const { personalInfo, professionalSummary, experience, education, skills, certifications } = data;
  
  const renderSkillsList = () => {
    if (!skills) return [];
    return skills.split(',').map(skill => skill.trim());
  };

  return (
    <div className="modern-template">
      <button onClick={onEdit} className="edit-btn">
        <i className="fas fa-edit"></i> Edit Information
      </button>
      
      <div className="modern-header">
        <div className="modern-header-content">
          <h1>{personalInfo.fullName || 'Your Name'}</h1>
          <div className="modern-contact">
            {personalInfo.email && <span><i className="fas fa-envelope"></i> {personalInfo.email}</span>}
            {personalInfo.phone && <span><i className="fas fa-phone"></i> {personalInfo.phone}</span>}
            {personalInfo.address && <span><i className="fas fa-map-marker-alt"></i> {personalInfo.address}</span>}
            {personalInfo.linkedin && <span><i className="fab fa-linkedin"></i> {personalInfo.linkedin}</span>}
            {personalInfo.portfolio && <span><i className="fas fa-globe"></i> {personalInfo.portfolio}</span>}
          </div>
        </div>
      </div>
      
      <div className="modern-body">
        {professionalSummary && (
          <div className="modern-section">
            <h2><i className="fas fa-user-circle"></i> Professional Summary</h2>
            <p>{professionalSummary}</p>
          </div>
        )}
        
        {experience && (
          <div className="modern-section">
            <h2><i className="fas fa-briefcase"></i> Work Experience</h2>
            <div className="modern-experience">
              {experience.split('\n').map((exp, idx) => (
                exp.trim() && <p key={idx}>{exp}</p>
              ))}
            </div>
          </div>
        )}
        
        <div className="modern-grid">
          {education && (
            <div className="modern-section">
              <h2><i className="fas fa-graduation-cap"></i> Education</h2>
              <div className="modern-education">
                {education.split('\n').map((edu, idx) => (
                  edu.trim() && <p key={idx}>{edu}</p>
                ))}
              </div>
            </div>
          )}
          
          {skills && (
            <div className="modern-section">
              <h2><i className="fas fa-code"></i> Skills</h2>
              <div className="modern-skills">
                {renderSkillsList().map((skill, idx) => (
                  <span key={idx} className="modern-skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {certifications && (
          <div className="modern-section">
            <h2><i className="fas fa-certificate"></i> Certifications</h2>
            <div className="modern-certifications">
              {certifications.split('\n').map((cert, idx) => (
                cert.trim() && <p key={idx}>{cert}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;