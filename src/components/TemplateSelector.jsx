import React from 'react';

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      icon: '✨',
      description: 'Clean, contemporary design with subtle gradients'
    },
    {
      id: 'ats',
      name: 'ATS-Friendly',
      icon: '📊',
      description: 'Optimized for applicant tracking systems'
    },
    {
      id: 'minimal',
      name: 'Minimal',
      icon: '🎯',
      description: 'Simple, elegant, and focused on content'
    },
    {
      id: 'creative',
      name: 'Creative',
      icon: '🎨',
      description: 'Bold colors and unique layout'
    }
  ];

  return (
    <div className="template-selector">
      <h2>
        <i className="fas fa-palette"></i> Choose Your Resume Template
      </h2>
      <div className="template-grid">
        {templates.map(template => (
          <div
            key={template.id}
            className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div className="template-icon">{template.icon}</div>
            <h3>{template.name}</h3>
            <p>{template.description}</p>
            {selectedTemplate === template.id && (
              <div className="selected-badge">
                <i className="fas fa-check-circle"></i> Selected
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;