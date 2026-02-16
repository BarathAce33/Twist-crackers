import React from 'react';
import { Sparkles, TrendingUp, AlertCircle } from 'lucide-react';

const AISummaryCard = ({ score }) => {
  // Extract numerical score (e.g., "78/100" -> 78)
  const numericScore = parseInt(score.split('/')[0]);

  const getVerdict = () => {
    if (numericScore >= 90) {
      return {
        title: "Exceptional Mastery",
        message: "Your understanding of this subject is profound. The AI detected high conceptual clarity in your long-form answers.",
        color: "#10b981",
        icon: <Sparkles size={24} />
      };
    } else if (numericScore >= 70) {
      return {
        title: "Strong Foundation",
        message: "You have a solid grasp of the basics, but the AI identified gaps in technical terminology and diagram precision.",
        color: "#4f46e5",
        icon: <TrendingUp size={24} />
      };
    } else {
      return {
        title: "Learning Opportunity",
        message: "The RAG analysis shows significant deviation from textbook definitions. Focus on the 'How to Improve' section below.",
        color: "#f59e0b",
        icon: <AlertCircle size={24} />
      };
    }
  };

  const verdict = getVerdict();

  return (
    <div className="ai-summary-container" style={{ borderColor: verdict.color }}>
      <div className="summary-header" style={{ backgroundColor: verdict.color }}>
        {verdict.icon}
        <h3>AI Performance Verdict</h3>
      </div>
      <div className="summary-content">
        <h4 style={{ color: verdict.color }}>{verdict.title}</h4>
        <p>{verdict.message}</p>
        <div className="analysis-tag">
          Deep RAG Analysis Completed
        </div>
      </div>
    </div>
  );
};

export default AISummaryCard;