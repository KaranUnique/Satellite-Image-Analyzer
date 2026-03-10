import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// Colors matched to the backend mappings for visual consistency
const COLORS = {
  'Barren Land': '#94a3b8',   // slate-400
  'Vegetation': '#10b981',    // emerald-500
  'Urban': '#ef4444',         // red-500
  'Water': '#0ea5e9',         // sky-500
  'Other': '#f59e0b',         // amber-500
};

const MetricsChart = ({ data }) => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="percentage"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.type] || COLORS['Other']} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9', borderRadius: '0.5rem' }}
             itemStyle={{ color: '#f1f5f9' }}
             formatter={(value) => [`${value}%`, 'Coverage']}
          />
          <Legend 
             verticalAlign="bottom" 
             height={36}
             iconType="circle"
             wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MetricsChart;
