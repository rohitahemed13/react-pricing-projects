import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
   const resultData = [
  {
    "name": "Rahim",
    "roll": 101,
    "physics": 85,
    "chemistry": 78,
    "math": 90
  },
  {
    "name": "Karim",
    "roll": 102,
    "physics": 72,
    "chemistry": 88,
    "math": 80
  },
  {
    "name": "Sadia",
    "roll": 103,
    "physics": 91,
    "chemistry": 84,
    "math": 89
  },
  {
    "name": "Nusrat",
    "roll": 104,
    "physics": 76,
    "chemistry": 81,
    "math": 73
  },
  {
    "name": "Arif",
    "roll": 105,
    "physics": 88,
    "chemistry": 79,
    "math": 92
  }
]

const ResultCharts = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
           <XAxis dataKey='name'></XAxis>
             <YAxis></YAxis>
          <Line dataKey='math' stroke='green'></Line>
          <Line dataKey='chemistry' stroke='red'></Line>
          <Line dataKey='physics' stroke='blue'></Line>
            </LineChart>
        </div>
    );
};

export default ResultCharts;