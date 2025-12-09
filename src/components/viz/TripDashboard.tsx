'use client';

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';

interface TripStat {
  name: string;
  value: number;
  unit: string;
}

interface DashboardProps {
  stats: TripStat[];
  className?: string;
}

interface TooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--lab-panel)] border border-[var(--lab-cyan)] p-2 font-lab-mono text-xs">
        <p className="text-[var(--lab-text-main)]">{`${label} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

export const TripDashboard: React.FC<DashboardProps> = ({ stats, className }) => {
  return (
    <div className={`w-full p-4 border border-[var(--lab-grid)] bg-[var(--lab-panel)]/60 backdrop-blur-md ${className}`}>
      <h3 className="font-lab-mono text-[var(--lab-cyan)] mb-4 text-sm flex items-center justify-between">
        <span className="flex items-center">
            <span className="w-2 h-2 bg-[var(--lab-cyan)] mr-2 inline-block animate-pulse"/>
            TRIP_METRICS_V1
        </span>
        <span className="text-[10px] opacity-70">LIVE_DATA</span>
      </h3>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <BarChart data={stats} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--lab-grid)" vertical={false} opacity={0.5} />
            <XAxis 
              dataKey="name" 
              stroke="var(--lab-mono)" 
              tick={{ fill: 'var(--lab-mono)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="var(--lab-mono)" 
              tick={{ fill: 'var(--lab-mono)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{fill: 'var(--lab-cyan)', opacity: 0.1}} />
            <Bar 
              dataKey="value" 
              fill="var(--lab-cyan)" 
              radius={[2, 2, 0, 0]}
              animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
