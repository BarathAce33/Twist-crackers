import React from 'react';

const SectionPerformanceTable = () => {
  const sections = [
    { name: 'Cognitive', score: '24.00', avg: '31.05', top: '50.00', least: '0.00' },
    { name: 'Technical MCQ', score: '21.00', avg: '25.08', top: '40.00', least: '0.00' },
    { name: 'Coding', score: '0.00', avg: '5.09', top: '20.00', least: '0.00' }
  ];

  return (
    <div className="table-container">
      <table className="performance-table">
        <thead>
          <tr>
            <th>Sections</th>
            <th>Score</th>
            <th>Average Score</th>
            <th>Top Score</th>
            <th>Least Score</th>
          </tr>
        </thead>
        <tbody>
          {sections.map((row, index) => (
            <tr key={index}>
              <td className="section-name">{row.name}</td>
              <td>{row.score}</td>
              <td>{row.avg}</td>
              <td>{row.top}</td>
              <td>{row.least}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SectionPerformanceTable;
