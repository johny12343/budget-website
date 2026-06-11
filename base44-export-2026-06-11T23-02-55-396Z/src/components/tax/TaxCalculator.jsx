import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingDown, TrendingUp, DollarSign, Percent } from 'lucide-react';

export default function TaxCalculator() {
  const [grossIncome, setGrossIncome] = useState(156849);
  const [taxRate, setTaxRate] = useState(38.16);

  const results = useMemo(() => {
    const annualTax = grossIncome * (taxRate / 100);
    const netAnnual = grossIncome - annualTax;
    return {
      annualTax,
      monthlyTax: annualTax / 12,
      netAnnual,
      netMonthly: netAnnual / 12,
    };
  }, [grossIncome, taxRate]);

  const fmt = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const isLow = results.netMonthly < 5000;

  return (
    <section id="tax" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">Projection Lab</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Tax Calculator
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            Simulate different income levels and tax rates to see their impact on take-home pay.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-[#161b22] border border-[#1e293b] rounded-xl overflow-hidden">
            <div className="h-[2px] w-full bg-[#3b82f6]" />
            <div className="p-6 sm:p-8">
              {/* Inputs */}
              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-mono text-[#94a3b8] tracking-wider uppercase flex items-center gap-2">
                      <DollarSign className="w-3.5 h-3.5 text-[#3b82f6]" />
                      Gross Annual Income
                    </label>
                    <span className="mono-number text-sm font-semibold text-[#f8fafc]">{fmt(grossIncome)}</span>
                  </div>
                  <input
                    type="range"
                    min={30000}
                    max={500000}
                    step={1000}
                    value={grossIncome}
                    onChange={(e) => setGrossIncome(Number(e.target.value))}
                    className="w-full h-2 bg-[#1e293b] rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#3b82f6]
                      [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform
                      [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(59,130,246,0.4)]
                      [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-[#3b82f6] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:cursor-pointer"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] font-mono text-[#94a3b8]/60">$30K</span>
                    <span className="text-[10px] font-mono text-[#94a3b8]/60">$500K</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-mono text-[#94a3b8] tracking-wider uppercase flex items-center gap-2">
                      <Percent className="w-3.5 h-3.5 text-[#3b82f6]" />
                      Tax Rate
                    </label>
                    <span className="mono-number text-sm font-semibold text-[#f8fafc]">{taxRate.toFixed(2)}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={55}
                    step={0.01}
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="w-full h-2 bg-[#1e293b] rounded-full appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#3b82f6]
                      [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform
                      [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(59,130,246,0.4)]
                      [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-[#3b82f6] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:cursor-pointer"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] font-mono text-[#94a3b8]/60">20%</span>
                    <span className="text-[10px] font-mono text-[#94a3b8]/60">55%</span>
                  </div>
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 gap-3">
                <ResultCard
                  label="Annual Tax Owed"
                  value={fmt(results.annualTax)}
                  icon={TrendingDown}
                  variant="red"
                />
                <ResultCard
                  label="Monthly Tax Owed"
                  value={fmt(results.monthlyTax)}
                  icon={TrendingDown}
                  variant="red"
                />
                <ResultCard
                  label="Net Annual Income"
                  value={fmt(results.netAnnual)}
                  icon={TrendingUp}
                  variant={isLow ? 'warning' : 'green'}
                />
                <ResultCard
                  label="Net Monthly Income"
                  value={fmt(results.netMonthly)}
                  icon={TrendingUp}
                  variant={isLow ? 'warning' : 'green'}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ResultCard({ label, value, icon: Icon, variant }) {
  const colors = {
    red: 'text-red-400 bg-red-500/5 border-red-500/10',
    green: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10',
    warning: 'text-amber-400 bg-amber-500/5 border-amber-500/10',
  };
  const iconColors = {
    red: 'text-red-400/60',
    green: 'text-emerald-400/60',
    warning: 'text-amber-400/60',
  };

  return (
    <div className={`rounded-lg border p-4 transition-all duration-300 ${colors[variant]}`}>
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className={`w-3.5 h-3.5 ${iconColors[variant]}`} />
        <p className="text-[10px] font-mono tracking-wider uppercase text-[#94a3b8]">{label}</p>
      </div>
      <p className={`mono-number text-xl sm:text-2xl font-bold tracking-tight ${
        variant === 'red' ? 'text-red-400' : variant === 'warning' ? 'text-amber-400' : 'text-emerald-400'
      }`}>
        {value}
      </p>
    </div>
  );
}