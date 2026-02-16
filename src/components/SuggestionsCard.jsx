import React from 'react';

const SuggestionsCard = ({ feedback }) => {
  return (
    <div className="suggestions-card">
      <div className="feedback-header">
        <span className="ai-badge">AI Insight</span>
        <h3>Concept Gap Identified</h3>
      </div>
      <div className="feedback-body">
        <p className="error-description">
          <strong>What's missing:</strong> {feedback.missingConcept}
        </p>
        <p className="why-text">
          <strong>Why it matters:</strong> {feedback.explanation}
        </p>
        <div className="learning-path">
          <h4>How to Improve:</h4>
          <ul>
            {feedback.steps.map((step, i) => <li key={i}>{step}</li>)}
          </ul>
        </div>
        <div className="rag-source">
          Source: {feedback.textbookReference}
        </div>
      </div>
    </div>
  );
};

export default SuggestionsCard;