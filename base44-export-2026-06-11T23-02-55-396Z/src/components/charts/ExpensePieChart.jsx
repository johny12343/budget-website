import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Housing', value: 17.9, amount: 1300 },
  { name: 'Education', value: 18.4, amount: 1333.33 },
  { name: 'RRSP', value: 32.4, amount: 2352.74 },
  { name: 'Groceries', value: 6.9, amount: 500 },
  { name: 'Health', value: 2.1, amount: 150 },
  { name: 'Transport', value: 1.7, amount: 125 },
  { name: 'Utilities', value: 1.4, amount: 100 },
  { name: 'Entertainment/Misc', value: 19.2, amount: 1393.98 },
];

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-lg px-4 py-3 shadow-xl">
      <p className="text-[#f8fafc] text-sm font-semibold">{d.name}</p>
      <p className="mono-number text-[#3b82f6] text-xs mt-1">{d.value}% — ${d.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}/mo</p>
    </div>
  );
};

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, name }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + (outerRadius + 24) * Math.cos(-midAngle * RADIAN);
  const y = cy + (outerRadius + 24) * Math.sin(-midAngle * RADIAN);
  if (value < 3) return null;
  return (
    <text x={x} y={y} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-[10px] font-mono fill-[#94a3b8]">
      {value}%
    </text>
  );
};

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4">
    {payload.map((entry, i) => (
      <div key={i} className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: entry.color }} />
        <span className="text-[11px] font-mono text-[#94a3b8]">{entry.value}</span>
      </div>
    ))}
  </div>
);

export default function ExpensePieChart() {
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-xl p-6">
      <h3 className="text-xs font-mono text-[#3b82f6] tracking-[0.15em] uppercase mb-1">Expense Distribution</h3>
      <p className="text-[#f8fafc] font-heading text-lg font-bold mb-6">Monthly Expense Breakdown</p>
      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
              label={renderLabel}
              stroke="#0f1117"
              strokeWidth={2}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
            <text x="50%" y="43%" textAnchor="middle" dominantBaseline="middle" className="fill-[#94a3b8] text-[10px] font-mono">
              TOTAL
            </text>
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-[#f8fafc] text-lg font-bold font-mono">
              $7,254.05
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}