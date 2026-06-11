import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell, LabelList } from 'recharts';

const data = [
  { name: 'Gross Income', value: 156849, pct: '100%', color: '#3b82f6' },
  { name: 'Total Expenses', value: 87048.65, pct: '55.5%', color: '#f59e0b' },
  { name: 'Taxes', value: 26806.85, pct: '17.1%', color: '#ef4444' },
  { name: 'Final Savings', value: 42993.50, pct: '27.4%', color: '#10b981' },
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-lg px-4 py-3 shadow-xl">
      <p className="text-[#f8fafc] text-sm font-semibold">{d.name}</p>
      <p className="mono-number text-[#3b82f6] text-xs mt-1">
        ${d.value.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({d.pct} of income)
      </p>
    </div>
  );
};

const CustomLabel = (props) => {
  const { x, y, width, value } = props;
  return (
    <text x={x + width / 2} y={y - 8} textAnchor="middle" className="fill-[#f8fafc] text-[10px] font-mono font-semibold">
      ${(value / 1000).toFixed(1)}K
    </text>
  );
};

const CustomXTick = ({ x, y, payload }) => {
  const item = data.find(d => d.name === payload.value);
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={14} textAnchor="middle" className="fill-[#f8fafc] text-[11px] font-mono font-medium">
        {payload.value}
      </text>
      <text x={0} y={0} dy={30} textAnchor="middle" className="fill-[#94a3b8] text-[10px] font-mono">
        {item?.pct}
      </text>
    </g>
  );
};

export default function IncomeBarChart() {
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-xl p-6">
      <h3 className="text-xs font-mono text-[#3b82f6] tracking-[0.15em] uppercase mb-1">Annual Comparison</h3>
      <p className="text-[#f8fafc] font-heading text-lg font-bold mb-6">Income vs Expenses</p>
      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="25%" margin={{ top: 25, right: 10, left: 10, bottom: 40 }}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={<CustomXTick />}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
              <LabelList content={<CustomLabel />} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}