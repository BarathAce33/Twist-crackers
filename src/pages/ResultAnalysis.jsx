import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

// Component Imports
import ScoreCounter from '../components/ScoreCounter';
import SectionPerformanceTable from '../components/SectionPerformanceTable';
import SuggestionsCard from '../components/SuggestionsCard';
import AISummaryCard from '../components/AISummaryCard';
import PageWrapper from '../components/PageWrapper';

const ResultAnalysis = ({ subject }) => {
  const subjectData = {
    Science: {
      totalScore: "78/100",
      timeSpent: "01:10:45",
      feedback: {
        missingConcept: "Law of Reflection & Ray Diagrams",
        explanation: "You correctly stated the law but failed to draw the normal line in the diagram, which led to a 2-mark deduction.",
        steps: ["Review Chapter 10: Light", "Practice drawing incident and reflected rays", "Label the Normal line"],
        reference: "NCERT Science Class 10, Page 161"
      }
    },
    Mathematics: {
      totalScore: "92/100",
      timeSpent: "01:45:20",
      feedback: {
        missingConcept: "Quadratic Formula derivation",
        explanation: "The calculation was correct, but you skipped the step-by-step derivation required for a 5-mark question.",
        steps: ["Practice completing the square method", "Memorize the discriminant formula"],
        reference: "CBSE Mathematics Class 10, Page 75"
      }
    }
  };

  const currentData = subjectData[subject] || subjectData.Science;
  const numericScore = parseInt(currentData.totalScore);

  useEffect(() => {
    if (numericScore >= 90) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
      
      return () => clearInterval(interval);
    }
  }, [subject, numericScore]);

  return (
    <PageWrapper>
      <div className="analysis-page fade-in">
        {numericScore >= 90 && (
          <div className="celebration-badge">🎉 Top Performer!</div>
        )}
        
        {/* --- UPDATED HEADER START --- */}
        <div className="analysis-header">
          <div className="header-text-group">
            <h2>{subject} Result Analysis</h2>
            <span className="rag-status-tag">Deep RAG Analysis Completed</span>
          </div>
          <button 
            className="button-secondary no-print" 
            onClick={() => window.print()} 
          >
            Download PDF Report
          </button>
        </div>
        {/* --- UPDATED HEADER END --- */}

        <div className="analysis-grid">
          <div className="left-column">
            <ScoreCounter 
              score={currentData.totalScore} 
              time={currentData.timeSpent} 
            />
            <SectionPerformanceTable subject={subject} />
          </div>

          <div className="right-column">
            <AISummaryCard score={currentData.totalScore} />
            <SuggestionsCard feedback={currentData.feedback} />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ResultAnalysis;