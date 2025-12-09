'use client';

import React from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

interface CostItem {
  category: string;
  amount: number;
}

interface CostChartProps {
  data: CostItem[];
  className?: string;
  currency?: string;
}

const COLORS = ['#06b6d4', '#22d3ee', '#67e8f9', '#a5f3fc', '#cffafe'];

export const TripCostChart: React.FC<CostChartProps> = ({ data, className, currency = 'JPY' }) => {
  return (
    <div className={`w-full p-4 border border-[var(--lab-grid)] bg-[var(--lab-panel)] ${className}`}>
      <h3 className="font-lab-mono text-[var(--lab-cyan)] mb-4 text-sm flex items-center">
        <span className="w-2 h-2 bg-[var(--lab-cyan)] mr-2 inline-block rounded-full"/>
        COST_ANALYSIS_V1
      </h3>
      
      <div className="h-64 w-full">
         <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="amount"
              nameKey="category"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => `${value.toLocaleString()} ${currency}`}
              contentStyle={{ backgroundColor: 'var(--lab-panel)', borderColor: 'var(--lab-cyan)', fontFamily: 'var(--font-mono)' }}
              itemStyle={{ color: 'var(--lab-text-main)' }}
            />
            <Legend 
              layout="vertical" 
              verticalAlign="middle" 
              align="right"
              wrapperStyle={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
