import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const budgetData = [
  { category: 'Job', item: 'NVIDIA Software Engineer', monthly: 13070.75, yearly: 156849.00, source: 'Levels.fyi, Indeed', type: 'income' },
  { category: 'Investments', item: 'S&P 500 / AI Portfolio', monthly: 600.00, yearly: 7200.00, source: 'Vanguard, Yahoo Finance', type: 'expense' },
  { category: 'ROI', item: 'Investment Growth (8%)', monthly: 48.00, yearly: 576.00, source: 'Historical S&P 500', type: 'income' },
  { category: 'Phone', item: 'iPhone 17 Financing', monthly: 106.31, yearly: 1275.77, source: 'Apple', type: 'expense' },
  { category: 'Phone Plan', item: 'Rogers 60GB Plan', monthly: 60.00, yearly: 720.00, source: 'Rogers', type: 'expense' },
  { category: 'Entertainment', item: 'IPTV Subscription', monthly: 10.00, yearly: 120.00, source: 'Streaming', type: 'expense' },
  { category: 'Internet', item: 'Rogers 2 Gigabit', monthly: 95.00, yearly: 1140.00, source: 'Rogers', type: 'expense' },
  { category: 'Housing', item: 'Apartment Rent', monthly: 1300.00, yearly: 15600.00, source: 'Rentals.ca', type: 'expense' },
  { category: 'Utilities', item: 'Hydro & Electricity', monthly: 100.00, yearly: 1200.00, source: 'Canada Averages', type: 'expense' },
  { category: 'Groceries', item: 'Grocery Budget', monthly: 500.00, yearly: 6000.00, source: 'Walmart Canada', type: 'expense' },
  { category: 'Fast Food', item: 'Restaurants & Takeout', monthly: 80.00, yearly: 960.00, source: 'Restaurants Canada', type: 'expense' },
  { category: 'Transportation', item: 'PRESTO Transit', monthly: 75.00, yearly: 900.00, source: 'Metrolinx', type: 'expense' },
  { category: 'Transportation', item: 'Uber / Taxi', monthly: 50.00, yearly: 600.00, source: 'Uber', type: 'expense' },
  { category: 'Travel', item: 'Vegas Vacation Fund', monthly: 100.00, yearly: 1200.00, source: 'Expedia', type: 'expense' },
  { category: 'Credit Card', item: 'Monthly Budget', monthly: 300.00, yearly: 3600.00, source: 'CIBC', type: 'expense' },
  { category: 'Education', item: 'Student Loan Payments', monthly: 1333.33, yearly: 16000.00, source: 'Government of Canada', type: 'expense' },
  { category: 'Health', item: 'Health Insurance', monthly: 150.00, yearly: 1800.00, source: 'PolicyMe', type: 'expense' },
  { category: 'Fitness', item: 'Gym Membership', monthly: 50.00, yearly: 600.00, source: 'GoodLife Fitness', type: 'expense' },
  { category: 'Retirement', item: 'RRSP Contributions', monthly: 2352.74, yearly: 28232.88, source: 'CRA Guidelines', type: 'expense' },
];

const fmt = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function BudgetTable() {
  return (
    <section id="budget" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">The Ledger</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Budget Breakdown
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            Complete financial ledger with every income and expense line item.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl border border-[#1e293b] overflow-hidden bg-[#161b22]"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1e293b] bg-[#0f1117]/80 sticky top-0 backdrop-blur-xl z-10">
                  <th scope="col" className="text-left px-5 py-4 text-[10px] font-mono tracking-[0.15em] text-[#94a3b8] uppercase">Category</th>
                  <th scope="col" className="text-left px-5 py-4 text-[10px] font-mono tracking-[0.15em] text-[#94a3b8] uppercase">Item</th>
                  <th scope="col" className="text-right px-5 py-4 text-[10px] font-mono tracking-[0.15em] text-[#94a3b8] uppercase">Monthly ($)</th>
                  <th scope="col" className="text-right px-5 py-4 text-[10px] font-mono tracking-[0.15em] text-[#94a3b8] uppercase">Yearly ($)</th>
                  <th scope="col" className="text-left px-5 py-4 text-[10px] font-mono tracking-[0.15em] text-[#94a3b8] uppercase">Notes / Sources</th>
                </tr>
              </thead>
              <tbody>
                {budgetData.map((row, i) => (
                  <tr
                    key={i}
                    className={`scan-effect border-b border-[#1e293b]/60 transition-colors hover:bg-[#3b82f6]/[0.03] ${
                      row.type === 'income' ? '' : ''
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#3b82f6]/8 text-[#3b82f6] border border-[#3b82f6]/10">
                        {row.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[#f8fafc] font-medium text-sm">{row.item}</td>
                    <td className={`px-5 py-3.5 text-right mono-number font-semibold ${row.type === 'income' ? 'text-emerald-400' : 'text-[#f8fafc]'}`}>
                      {fmt(row.monthly)}
                    </td>
                    <td className={`px-5 py-3.5 text-right mono-number font-semibold ${row.type === 'income' ? 'text-emerald-400' : 'text-[#f8fafc]'}`}>
                      {fmt(row.yearly)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[#94a3b8] text-xs flex items-center gap-1.5 font-mono">
                        <ExternalLink className="w-3 h-3 text-[#3b82f6]/60" />
                        {row.source}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}