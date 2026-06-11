import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingDown, Receipt, PiggyBank } from 'lucide-react';
import StatCard from './StatCard';

export default function DashboardSection() {
  return (
    <section id="dashboard" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">Command Center</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Financial Overview
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            Real-time snapshot of income, expenses, taxes, and savings — click any card to toggle between monthly and yearly views.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Gross Monthly Income"
            monthly={13070.75}
            yearly={156849.00}
            icon={DollarSign}
            delay={0}
          />
          <StatCard
            title="Total Monthly Expenses"
            monthly={7254.05}
            yearly={87048.65}
            icon={TrendingDown}
            delay={0.1}
          />
          <StatCard
            title="Est. Monthly Taxes (38.16%)"
            monthly={2221.57}
            yearly={26806.85}
            icon={Receipt}
            delay={0.2}
          />
          <StatCard
            title="Final Monthly Savings"
            monthly={3595.13}
            yearly={42993.50}
            icon={PiggyBank}
            delay={0.3}
            highlight
          />
        </div>
      </div>
    </section>
  );
}