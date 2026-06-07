import React from 'react';
import './TemplateStyles.css';

const ATSTemplate = ({ data, onEdit }) => {
  const { personalInfo, professionalSummary, experience, education, skills, certifications } = data;
  
  const renderSkillsList = () => {
    if (!skills) return [];
    return skills.split(',').map(skill => skill.trim());
  };

  return (
    <div className="ats-template">
      <button onClick={onEdit} className="edit-btn">
        <i className="fas fa-edit"></i> Edit Information
      </button>
      
      <div className="ats-header">
        <h1>{personalInfo.fullName || 'Your Name'}</h1>
        <div className="ats-contact">
          {personalInfo.email} | {personalInfo.phone} | {personalInfo.address}
          {personalInfo.linkedin && ` | ${personalInfo.linkedin}`}
          {personalInfo.portfolio && ` | ${personalInfo.portfolio}`}
        </div>
        <hr className="ats-hr" />
      </div>
      
      <div className="ats-body">
        {professionalSummary && (
          <div className="ats-section">
            <h2>PROFESSIONAL SUMMARY</h2>
            <p>{professionalSummary}</p>
          </div>
        )}
        
        {experience && (
          <div className="ats-section">
            <h2>WORK EXPERIENCE</h2>
            <div className="ats-experience">
              {experience.split('\n').map((exp, idx) => (
                exp.trim() && <p key={idx}>• {exp}</p>
              ))}
            </div>
          </div>
        )}
        
        {education && (
          <div className="ats-section">
            <h2>EDUCATION</h2>
            <div className="ats-education">
              {education.split('\n').map((edu, idx) => (
                edu.trim() && <p key={idx}>• {edu}</p>
              ))}
            </div>
          </div>
        )}
        
        {skills && (
          <div className="ats-section">
            <h2>SKILLS</h2>
            <div className="ats-skills">
              {renderSkillsList().join(', ')}
            </div>
          </div>
        )}
        
        {certifications && (
          <div className="ats-section">
            <h2>CERTIFICATIONS</h2>
            <div className="ats-certifications">
              {certifications.split('\n').map((cert, idx) => (
                cert.trim() && <p key={idx}>• {cert}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ATSTemplate;