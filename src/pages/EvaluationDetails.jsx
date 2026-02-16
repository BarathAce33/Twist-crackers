// import PageWrapper from "../components/PageWrapper";
// import ScoreCounter from "../components/ScoreCounter";
// import { PieChart, Pie, Cell } from "recharts";

// export default function EvaluationDetails() {
//   const data = [
//     { name: "Score", value: 76 },
//     { name: "Remaining", value: 24 }
//   ];

//   return (
//     <PageWrapper>
//       <div className="container">
//         <div className="card" style={{ display: "flex", justifyContent: "space-between" }}>
//           <div>
//             <h3>Total Score: 38 / 50</h3>
//             <ScoreCounter value={76} />
//           </div>

//           <PieChart width={220} height={220}>
//             <Pie
//               data={data}
//               innerRadius={70}
//               outerRadius={90}
//               dataKey="value"
//             >
//               <Cell fill="#2a5298" />
//               <Cell fill="#e0e0e0" />
//             </Pie>
//           </PieChart>
//         </div>
//       </div>
//     </PageWrapper>
//   );
// }

import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function EvaluationDetails() {
  const navigate = useNavigate();

  const results = [
    { name: "Rahul Sharma", marks: "38 / 50" },
    { name: "Ananya Patel", marks: "41 / 50" },
    { name: "Vikram Mehta", marks: "35 / 50" },
  ];

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-header">
        <h1>Evaluation Results</h1>
        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {results.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td className="highlight">{student.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}







