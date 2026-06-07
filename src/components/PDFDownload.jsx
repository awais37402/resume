import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PDFDownload = ({ targetRef, filename }) => {
  const handleDownload = async () => {
    const element = document.getElementById(targetRef);
    if (!element) {
      alert('Resume preview not found!');
      return;
    }

    try {
      // Show loading state
      const button = document.querySelector('.download-btn');
      const originalText = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Generating PDF...';
      button.disabled = true;

      // Set temporary styles for better PDF capture
      const originalOverflow = element.style.overflow;
      const originalHeight = element.style.height;
      element.style.overflow = 'visible';
      element.style.height = 'auto';

      // Capture the element with higher quality
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });

      // Restore original styles
      element.style.overflow = originalOverflow;
      element.style.height = originalHeight;

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      let page = 1;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Add additional pages if needed
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
        page++;
      }

      // Save the PDF
      pdf.save(`${filename}.pdf`);
      
      // Reset button
      button.innerHTML = originalText;
      button.disabled = false;
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
      
      const button = document.querySelector('.download-btn');
      if (button) {
        button.innerHTML = '<i class="fas fa-download"></i> Download PDF';
        button.disabled = false;
      }
    }
  };

  return (
    <button onClick={handleDownload} className="download-btn">
      <i className="fas fa-download"></i> Download PDF
    </button>
  );
};

export default PDFDownload;