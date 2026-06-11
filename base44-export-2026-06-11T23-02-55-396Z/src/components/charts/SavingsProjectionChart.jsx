import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Area, AreaChart } from 'recharts';

function generateProjectionData() {
  const annualSavings = 42993.50;
  const annualExpenses = 87048.65;
  const growthRate = 0.08;
  const data = [];
  let cumulative = 0;

  for (let year = 0; year <= 10; year++) {
    if (year === 0) {
      data.push({
        year: `Year ${year}`,
        savings: 0,
        expenses: annualExpenses,
      });
    } else {
      cumulative = (cumulative + annualSavings) * (1 + growthRate);
      data.push({
        year: `Year ${year}`,
        savings: Math.round(cumulative * 100) / 100,
        expenses: annualExpenses * year,
      });
    }
  }
  return data;
}

const projectionData = generateProjectionData();

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-lg px-4 py-3 shadow-xl">
      <p className="text-[#f8fafc] text-sm font-semibold mb-2">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="mono-number text-xs mt-0.5" style={{ color: p.color }}>
          {p.name === 'savings' ? 'Cumulative Savings' : 'Cumulative Expenses'}: $
          {p.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      ))}
    </div>
  );
};

export default function SavingsProjectionChart() {
  return (
    <div className="bg-[#161b22] border border-[#1e293b] rounded-xl p-6">
      <h3 className="text-xs font-mono text-[#3b82f6] tracking-[0.15em] uppercase mb-1">Growth Trajectory</h3>
      <p className="text-[#f8fafc] font-heading text-lg font-bold mb-2">10-Year Savings Projection</p>
      <p className="text-[#94a3b8] text-xs font-mono mb-6">Savings with 8% annual investment return vs. cumulative expenses</p>
      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'JetBrains Mono' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="savings"
              stroke="#3b82f6"
              strokeWidth={3}
              fill="url(#savingsGradient)"
              dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: '#3b82f6', stroke: '#0f1117', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#94a3b8"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#3b82f6] rounded-full" />
          <span className="text-[11px] font-mono text-[#94a3b8]">Cumulative Savings (8% return)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#94a3b8] rounded-full border-dashed" style={{ borderTop: '2px dashed #94a3b8', height: 0 }} />
          <span className="text-[11px] font-mono text-[#94a3b8]">Cumulative Expenses</span>
        </div>
      </div>
    </div>
  );
}