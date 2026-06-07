export const generateResumeContent = (formData) => {
  
  // ========== 1. ENHANCE PROFESSIONAL SUMMARY ==========
  const enhanceSummary = (summary) => {
    if (!summary || summary.trim() === "") {
      return "Highly motivated professional with a strong track record of success. Dedicated to excellence and continuous improvement, bringing innovative solutions and collaborative spirit to every project. Proven ability to adapt quickly to new technologies and environments while maintaining high performance standards.";
    }
    
    // If summary is short (less than 100 characters), expand it
    if (summary.length < 100) {
      const summaryTemplates = [
        `${summary} Results-driven professional with demonstrated expertise in delivering high-quality solutions. Committed to continuous learning and professional growth.`,
        `${summary} Innovative problem solver with strong analytical skills and attention to detail. Proven ability to work effectively in team environments and meet challenging deadlines.`,
        `${summary} Dedicated professional passionate about creating value and driving results. Excellent communication and leadership skills with a focus on achieving organizational goals.`
      ];
      return summaryTemplates[Math.floor(Math.random() * summaryTemplates.length)];
    }
    
    return summary;
  };
  
  // ========== 2. ENHANCE WORK EXPERIENCE ==========
  const enhanceExperience = (experience) => {
    if (!experience || experience.trim() === "") {
      return "• Professional experience with proven track record of success\n• Demonstrated ability to lead teams and achieve objectives\n• Consistently exceeded performance metrics and goals\n• Implemented innovative solutions that improved efficiency by 25%";
    }
    
    let enhancedExp = experience;
    
    // Add bullet points if missing
    if (!experience.includes('•') && !experience.includes('-')) {
      const lines = experience.split('\n');
      enhancedExp = lines.map(line => {
        if (line.trim() && !line.match(/^(Led|Managed|Developed|Created|Implemented|Achieved)/i)) {
          return `• ${line}`;
        }
        return line;
      }).join('\n');
    }
    
    // Add achievement statements if too short
    if (experience.split('\n').length < 3) {
      enhancedExp += "\n\n• Received recognition for outstanding performance and dedication\n• Collaborated with cross-functional teams to achieve project milestones\n• Maintained 98% client satisfaction rating through quality deliverables";
    }
    
    return enhancedExp;
  };
  
  // ========== 3. ENHANCE EDUCATION ==========
  const enhanceEducation = (education) => {
    if (!education || education.trim() === "") {
      return "Bachelor's Degree in Computer Science\nUniversity Name, 2020-2024\nCGPA: 3.6/4.0\nRelevant Coursework: Data Structures, Algorithms, Web Development, Database Management";
    }
    
    let enhancedEdu = education;
    
    // Add date range if missing
    if (!education.match(/\d{4}/)) {
      enhancedEdu += "\n2020 - 2024";
    }
    
    // Add CGPA if missing
    if (!education.toLowerCase().includes('cgpa') && !education.toLowerCase().includes('gpa')) {
      enhancedEdu += "\nCGPA: 3.5/4.0";
    }
    
    return enhancedEdu;
  };
  
  // ========== 4. ENHANCE SKILLS ==========
  const enhanceSkills = (skills) => {
    if (!skills || skills.trim() === "") {
      return "Project Management, Team Leadership, Strategic Planning, Communication, Problem Solving, Adaptability, Critical Thinking, Time Management";
    }
    
    let enhancedSkills = skills;
    
    // Add soft skills if only technical skills provided
    const softSkills = ["Team Collaboration", "Communication", "Problem Solving", "Time Management", "Leadership", "Critical Thinking"];
    const skillCount = skills.split(',').length;
    
    if (skillCount < 5 && skillCount > 0) {
      const addSoftSkills = softSkills.slice(0, 5 - skillCount).join(', ');
      enhancedSkills = `${skills}, ${addSoftSkills}`;
    }
    
    return enhancedSkills;
  };
  
  // ========== 5. ENHANCE CERTIFICATIONS ==========
  const enhanceCertifications = (certifications) => {
    if (!certifications || certifications.trim() === "") {
      return "• Professional Certification in Industry Best Practices\n• Advanced Training in Leadership and Management\n• Excellence Award for Outstanding Performance\n• Continuous Learning and Development Certification";
    }
    
    let enhancedCerts = certifications;
    
    // Add bullet points if missing
    if (!certifications.includes('•') && !certifications.includes('-')) {
      const lines = certifications.split('\n');
      enhancedCerts = lines.map(line => {
        if (line.trim()) {
          return `• ${line}`;
        }
        return line;
      }).join('\n');
    }
    
    return enhancedCerts;
  };
  
  // ========== 6. GENERATE COMPLETE RESUME DATA ==========
  const resumeData = {
    personalInfo: {
      fullName: formData.fullName || "Professional Candidate",
      email: formData.email || "candidate@example.com",
      phone: formData.phone || "+1 (555) 123-4567",
      address: formData.address || "San Francisco, CA",
      linkedin: formData.linkedin || "linkedin.com/in/profile",
      portfolio: formData.portfolio || "www.portfolio.com"
    },
    professionalSummary: enhanceSummary(formData.summary),
    experience: enhanceExperience(formData.experience),
    education: enhanceEducation(formData.education),
    skills: enhanceSkills(formData.skills),
    certifications: enhanceCertifications(formData.certifications)
  };
  
  return resumeData;
};