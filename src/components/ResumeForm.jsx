import React, { useState } from 'react';
import { generateResumeContent } from './utils/aiGenerator';

const ResumeForm = ({ onAIGeneration }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    portfolio: '',
    summary: '',
    experience: '',
    education: '',
    skills: '',
    certifications: ''
  });
  
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const generatedResume = generateResumeContent(formData);
      onAIGeneration(generatedResume);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>
          <i className="fas fa-robot"></i> AI Resume Builder
        </h1>
        <p>Fill in your details and let AI create a professional resume for you</p>
      </div>
      
      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-section">
          <h3>
            <i className="fas fa-user"></i> Personal Information
          </h3>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="City, State, Country"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>LinkedIn</label>
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="linkedin.com/in/username"
              />
            </div>
            <div className="form-group">
              <label>Portfolio</label>
              <input
                type="text"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="portfolio.com"
              />
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <h3>
            <i className="fas fa-file-alt"></i> Professional Summary
          </h3>
          <div className="form-group">
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              rows="4"
              placeholder="Brief description of your professional background and career goals..."
            />
          </div>
        </div>
        
        <div className="form-section">
          <h3>
            <i className="fas fa-briefcase"></i> Work Experience
          </h3>
          <div className="form-group">
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              rows="6"
              placeholder="Job Title, Company, Date, Responsibilities (one per line or paragraph)..."
            />
          </div>
        </div>
        
        <div className="form-section">
          <h3>
            <i className="fas fa-graduation-cap"></i> Education
          </h3>
          <div className="form-group">
            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              rows="4"
              placeholder="Degree, Institution, Year, GPA..."
            />
          </div>
        </div>
        
        <div className="form-section">
          <h3>
            <i className="fas fa-code"></i> Skills
          </h3>
          <div className="form-group">
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              rows="4"
              placeholder="Technical skills, soft skills, languages (separated by commas)..."
            />
          </div>
        </div>
        
        <div className="form-section">
          <h3>
            <i className="fas fa-certificate"></i> Certifications
          </h3>
          <div className="form-group">
            <textarea
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
              rows="3"
              placeholder="Certifications, awards, achievements..."
            />
          </div>
        </div>
        
        <button type="submit" className="generate-btn" disabled={isGenerating}>
          {isGenerating ? (
            <>
              <i className="fas fa-spinner fa-pulse"></i> Generating Resume with AI...
            </>
          ) : (
            <>
              <i className="fas fa-magic"></i> Generate Resume with AI
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ResumeForm;