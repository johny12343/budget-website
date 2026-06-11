import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const sources = [
  { name: 'Levels.fyi', usage: 'Software engineer salary data', url: 'https://www.levels.fyi' },
  { name: 'Indeed / Payscale', usage: 'Salary verification', url: 'https://www.indeed.com' },
  { name: 'Rentals.ca', usage: 'Canadian apartment pricing', url: 'https://www.rentals.ca' },
  { name: 'Rogers.com', usage: 'Internet and phone plan pricing', url: 'https://www.rogers.com' },
  { name: 'Apple.ca', usage: 'iPhone financing', url: 'https://www.apple.com/ca' },
  { name: 'Walmart Canada', usage: 'Grocery cost estimates', url: 'https://www.walmart.ca' },
  { name: 'Government of Canada', usage: 'Student loan and tax info', url: 'https://www.canada.ca' },
  { name: 'CRA (Canada Revenue Agency)', usage: 'RRSP contribution rules', url: 'https://www.canada.ca/en/revenue-agency.html' },
  { name: 'Metrolinx / PRESTO', usage: 'Transit pricing', url: 'https://www.prestocard.ca' },
  { name: 'Vanguard / Yahoo Finance', usage: 'Investment data', url: 'https://finance.yahoo.com' },
  { name: 'PolicyMe', usage: 'Health insurance rates', url: 'https://www.policyme.com' },
  { name: 'GoodLife Fitness', usage: 'Gym membership pricing', url: 'https://www.goodlifefitness.com' },
];

export default function SourcesSection() {
  return (
    <section id="sources" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">References</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Sources
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            All data in this budget plan is sourced from the following verified resources.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sources.map((source, i) => (
            <motion.a
              key={i}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="scan-effect group bg-[#161b22] border border-[#1e293b] rounded-xl p-5 hover:border-[#3b82f6]/30 transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-lg bg-[#3b82f6]/8 border border-[#3b82f6]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#3b82f6]/15 transition-colors">
                <ExternalLink className="w-4 h-4 text-[#3b82f6]/70 group-hover:text-[#3b82f6] transition-colors" />
              </div>
              <div className="min-w-0">
                <p className="text-[#f8fafc] font-semibold text-sm group-hover:text-[#3b82f6] transition-colors truncate">{source.name}</p>
                <p className="text-[#94a3b8] text-xs font-mono mt-0.5">{source.usage}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}