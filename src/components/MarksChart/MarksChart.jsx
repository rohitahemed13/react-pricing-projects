import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromise }) => {
    const marksDataRes = use(marksPromise);
    const marksdata = marksDataRes.data;
    // data processing for the chart
    const markschartData = marksdata.map(studentData => {
        const student ={
            id : studentData.id,
            name : studentData.name,
            physics : studentData.marks.physics,
            chemistry : studentData.marks.chemistry,
            math : studentData.marks.math
        }

        const avg = (student.physics+ student.chemistry + student.math) / 3;
         
             student.avg = avg;
        return student;
    })
          
   console.log(markschartData);
   
    return (
        <div className='p-4 w-screen mx-auto '>
            <BarChart width={500} height={300} data={markschartData}>
                <XAxis dataKey='name' ></XAxis>
                <YAxis></YAxis>
             <Bar dataKey='avg' fill='red'></Bar>
             <Bar dataKey='chemistry' fill='green'></Bar>
             <Bar dataKey='physics' fill='Blue'></Bar>
             <Bar dataKey='math' fill='orange'></Bar>

            </BarChart>
        </div>
    );
};

export default MarksChart;