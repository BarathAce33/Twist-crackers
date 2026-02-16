import React from 'react';

const MistakesList = ({ mistakes }) => {
  return (
    <div className="mistakes-container">
      <h3>Detailed AI Observations</h3>
      {mistakes.map((m, index) => (
        <div key={index} className="mistake-item">
          <div className="mistake-q">Question {m.qNo}: {m.questionText}</div>
          <div className="mistake-grid">
            <div className="mistake-col">
              <span className="label-red">What is wrong?</span>
              <p>{m.error}</p>
            </div>
            <div className="mistake-col">
              <span className="label-blue">Why it is wrong?</span>
              <p>{m.reason}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MistakesList;
