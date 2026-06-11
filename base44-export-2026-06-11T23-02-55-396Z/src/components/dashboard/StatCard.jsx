import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function useCountUp(target, duration = 1500, startOnView = true) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) requestAnimationFrame(step);
            else setValue(target);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, startOnView]);

  return { value, ref };
}

export default function StatCard({ title, monthly, yearly, icon: Icon, delay = 0, highlight = false }) {
  const [showYearly, setShowYearly] = useState(false);
  const { value: monthlyVal, ref } = useCountUp(monthly, 1800);
  const { value: yearlyVal, ref: yearlyRef } = useCountUp(yearly, 1800);

  const formatCurrency = (val) => {
    return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`scan-effect relative rounded-xl border overflow-hidden transition-all duration-500 cursor-pointer group ${
        highlight
          ? 'bg-[#161b22] border-[#3b82f6]/30 hover:border-[#3b82f6]/60'
          : 'bg-[#161b22] border-[#1e293b] hover:border-[#3b82f6]/30'
      }`}
      style={highlight ? { animation: 'glow-pulse 3s ease-in-out infinite' } : {}}
      onClick={() => setShowYearly(!showYearly)}
    >
      {/* Top accent border */}
      <div className={`h-[2px] w-full ${highlight ? 'bg-[#3b82f6]' : 'bg-[#3b82f6]/50'}`} />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {Icon && (
              <div className="w-9 h-9 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-[#3b82f6]" />
              </div>
            )}
            <p className="text-xs font-mono text-[#94a3b8] tracking-wider uppercase">{title}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setShowYearly(!showYearly); }}
            className="text-[10px] font-mono px-2 py-1 rounded-md border border-[#1e293b] text-[#94a3b8] hover:border-[#3b82f6]/50 hover:text-[#3b82f6] transition-all"
          >
            {showYearly ? 'MONTHLY' : 'YEARLY'}
          </button>
        </div>

        <div className="relative h-16 flex items-end">
          <div className={`absolute inset-0 transition-all duration-500 ${showYearly ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <p className={`mono-number text-3xl sm:text-4xl font-bold tracking-tight ${highlight ? 'text-[#3b82f6]' : 'text-[#f8fafc]'}`}>
              {formatCurrency(monthlyVal)}
            </p>
            <p className="text-xs font-mono text-[#94a3b8] mt-1">
              Yearly: {formatCurrency(yearly)}
            </p>
          </div>
          <div ref={yearlyRef} className={`absolute inset-0 transition-all duration-500 ${showYearly ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className={`mono-number text-3xl sm:text-4xl font-bold tracking-tight ${highlight ? 'text-[#3b82f6]' : 'text-[#f8fafc]'}`}>
              {formatCurrency(yearlyVal)}
            </p>
            <p className="text-xs font-mono text-[#94a3b8] mt-1">
              Monthly: {formatCurrency(monthly)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}