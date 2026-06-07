import React, { useState } from 'react';
import './styles/App.css';
import ResumeForm from './components/ResumeForm';
import TemplateSelector from './components/TemplateSelector';
import PDFDownload from './components/PDFDownload';
import ModernTemplate from './components/templates/ModernTemplate';
import ATSTemplate from './components/templates/ATSTemplate';
import MinimalTemplate from './components/templates/MinimalTemplate';
import CreativeTemplate from './components/templates/CreativeTemplate';

function App() {
  const [resumeData, setResumeData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  const handleAIGeneration = (generatedData) => {
    setResumeData(generatedData);
    setShowTemplateSelector(true);
  };

  const handleTemplateChange = (templateId) => {
    setSelectedTemplate(templateId);
  };

  const handleEditResume = () => {
    setShowTemplateSelector(false);
    setResumeData(null);
  };

  const renderTemplate = () => {
    if (!resumeData) return null;

    const templateProps = {
      data: resumeData,
      onEdit: handleEditResume
    };

    switch(selectedTemplate) {
      case 'modern':
        return <ModernTemplate {...templateProps} />;
      case 'ats':
        return <ATSTemplate {...templateProps} />;
      case 'minimal':
        return <MinimalTemplate {...templateProps} />;
      case 'creative':
        return <CreativeTemplate {...templateProps} />;
      default:
        return <ModernTemplate {...templateProps} />;
    }
  };

  return (
    <div className="App">
      {!showTemplateSelector && !resumeData && (
        <ResumeForm onAIGeneration={handleAIGeneration} />
      )}
      
      {showTemplateSelector && resumeData && (
        <>
          <TemplateSelector 
            selectedTemplate={selectedTemplate}
            onTemplateChange={handleTemplateChange}
          />
          <div className="preview-container">
            <div className="preview-header">
              <h2>
                <i className="fas fa-eye"></i> Live Preview
              </h2>
              <PDFDownload targetRef="resume-preview" filename={`resume_${resumeData.personalInfo?.fullName || 'resume'}`} />
            </div>
            <div id="resume-preview" className="resume-preview-wrapper">
              {renderTemplate()}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;