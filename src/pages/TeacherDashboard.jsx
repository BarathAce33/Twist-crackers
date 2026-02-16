import React, { useState } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';

const TeacherDashboard = ({ onStartEvaluation }) => {
  const [qPaper, setQPaper] = useState(null);
  const [answerSheets, setAnswerSheets] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = () => {
    if (!qPaper || answerSheets.length === 0) {
      alert("Please upload both the Question Paper and at least one Answer Sheet.");
      return;
    }
    setIsUploading(true);
    
    // Simulate API call to backend for OCR + RAG Processing
    setTimeout(() => {
      setIsUploading(false);
      onStartEvaluation();
    }, 4000); // Kept slightly longer so the animation is visible
  };

  return (
    <div className="teacher-container fade-in">
      <header className="dashboard-header">
        <h1>Teacher Portal</h1>
        <p>Upload documents to start the AI evaluation process.</p>
      </header>

      <div className="upload-section">
        {/* Question Paper Upload Box */}
        <div className={`upload-box ${qPaper ? 'success' : ''}`}>
          {/* LASER SCANNER ADDED HERE */}
          {isUploading && (
            <div className="scanner-overlay">
              <div className="laser-line"></div>
              <div className="scanning-text">OCR SCANNING...</div>
            </div>
          )}

          <Upload className="icon" />
          <h3>Question Paper</h3>
          <input 
            type="file" 
            onChange={(e) => setQPaper(e.target.files[0])} 
            id="q-upload" 
            hidden 
          />
          <label htmlFor="q-upload" className="button-secondary">
            {qPaper ? "Change File" : "Select PDF/Image"}
          </label>
          {qPaper && <p className="file-name">{qPaper.name}</p>}
        </div>

        {/* Answer Sheet Upload Box */}
        <div className={`upload-box ${answerSheets.length > 0 ? 'success' : ''}`}>
          {/* LASER SCANNER ADDED HERE */}
          {isUploading && (
            <div className="scanner-overlay">
              <div className="laser-line"></div>
              <div className="scanning-text">EXTRACTING HANDWRITING...</div>
            </div>
          )}

          <FileText className="icon" />
          <h3>Student Answer Sheets</h3>
          <input 
            type="file" 
            multiple 
            onChange={(e) => setAnswerSheets(Array.from(e.target.files))} 
            id="a-upload" 
            hidden 
          />
          <label htmlFor="a-upload" className="button-secondary">
            {answerSheets.length > 0 ? "Add More Files" : "Select Sheets"}
          </label>
          {answerSheets.length > 0 && <p className="file-name">{answerSheets.length} files selected</p>}
        </div>
      </div>

      <button 
        className="primary-cta-btn" 
        onClick={handleUpload} 
        disabled={isUploading}
      >
        {isUploading ? (
          <><Loader2 className="spinner" /> Analyzing with RAG Engine...</>
        ) : (
          "Start Evaluation"
        )}
      </button>
    </div>
  );
};

export default TeacherDashboard;
