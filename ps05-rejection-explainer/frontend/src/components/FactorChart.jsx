import React from 'react';
import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip } from 'recharts';

const FactorChart = ({ data }) => {
  // Add a scaled value for better radar visualization
  const chartData = data.map(item => ({
    subject: item.name,
    A: item.score,
    fullMark: item.max,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-800 border border-gray-700 p-3 rounded-lg shadow-xl">
          <p className="font-semibold text-gray-200">{payload[0].payload.subject}</p>
          <p className="text-brand-green font-bold text-lg">{payload[0].value} / 100</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-6">
      <h3 className="text-lg font-semibold mb-6 text-white text-center">Factor Breakdown</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="#374151" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Radar
              name="Score"
              dataKey="A"
              stroke="#10b981"
              strokeWidth={2}
              fill="#10b981"
              fillOpacity={0.3}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 space-y-3">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-sm text-gray-400">{item.name}</span>
            <div className="flex items-center gap-3 flex-1 ml-4">
              <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-green rounded-full transition-all duration-1000"
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold text-gray-200 w-8 text-right">{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FactorChart;
