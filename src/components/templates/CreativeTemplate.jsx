import React from 'react';
import './TemplateStyles.css';

const CreativeTemplate = ({ data, onEdit }) => {
  const { personalInfo, professionalSummary, experience, education, skills, certifications } = data;
  
  const renderSkillsList = () => {
    if (!skills) return [];
    return skills.split(',').map(skill => skill.trim());
  };

  return (
    <div className="creative-template">
      <button onClick={onEdit} className="edit-btn">
        <i className="fas fa-edit"></i> Edit Information
      </button>
      
      <div className="creative-sidebar">
        <div className="creative-profile">
          <div className="creative-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <h1>{personalInfo.fullName || 'Your Name'}</h1>
        </div>
        
        <div className="creative-contact">
          <h3>Contact</h3>
          {personalInfo.email && <p><i className="fas fa-envelope"></i> {personalInfo.email}</p>}
          {personalInfo.phone && <p><i className="fas fa-phone"></i> {personalInfo.phone}</p>}
          {personalInfo.address && <p><i className="fas fa-map-marker-alt"></i> {personalInfo.address}</p>}
          {personalInfo.linkedin && <p><i className="fab fa-linkedin"></i> {personalInfo.linkedin}</p>}
          {personalInfo.portfolio && <p><i className="fas fa-globe"></i> {personalInfo.portfolio}</p>}
        </div>
        
        {skills && (
          <div className="creative-skills">
            <h3>Skills</h3>
            <div className="creative-skills-list">
              {renderSkillsList().map((skill, idx) => (
                <span key={idx} className="creative-skill">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="creative-main">
        {professionalSummary && (
          <div className="creative-section">
            <h2>About Me</h2>
            <p>{professionalSummary}</p>
          </div>
        )}
        
        {experience && (
          <div className="creative-section">
            <h2>Experience</h2>
            {experience.split('\n').map((exp, idx) => (
              exp.trim() && <div key={idx} className="creative-item">{exp}</div>
            ))}
          </div>
        )}
        
        {education && (
          <div className="creative-section">
            <h2>Education</h2>
            {education.split('\n').map((edu, idx) => (
              edu.trim() && <div key={idx} className="creative-item">{edu}</div>
            ))}
          </div>
        )}
        
        {certifications && (
          <div className="creative-section">
            <h2>Achievements</h2>
            {certifications.split('\n').map((cert, idx) => (
              cert.trim() && <div key={idx} className="creative-item">{cert}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;