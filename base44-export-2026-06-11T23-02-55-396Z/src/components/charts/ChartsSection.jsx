import React from 'react';
import { motion } from 'framer-motion';
import ExpensePieChart from './ExpensePieChart';
import IncomeBarChart from './IncomeBarChart';
import SavingsProjectionChart from './SavingsProjectionChart';
import FreeTierActivities from './FreeTierActivities';

export default function ChartsSection() {
  return (
    <section id="charts" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">Insight Engine</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Charts & Analysis
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            Visual analytics for pattern recognition and financial forecasting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ExpensePieChart />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <IncomeBarChart />
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <SavingsProjectionChart />
        </motion.div>
        <FreeTierActivities />
      </div>
    </section>
  );
}