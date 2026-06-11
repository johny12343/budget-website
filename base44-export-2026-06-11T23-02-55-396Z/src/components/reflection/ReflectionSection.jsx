import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  {
    title: 'Why Budgeting Matters',
    content: `Even with a high-paying career at a company like NVIDIA, earning over $156,000 per year, financial success is never guaranteed without a structured budget. A large income can create a false sense of financial security, leading to lifestyle inflation, impulsive spending, and missed opportunities for wealth building. Budgeting is the foundation of financial literacy — it forces you to confront every dollar flowing in and out, ensuring that your money is working toward your goals rather than disappearing into unchecked expenses. This project demonstrates that regardless of how much you earn, intentional allocation of every dollar — from rent and groceries to investments and retirement — is the only path to long-term financial stability and freedom.`
  },
  {
    title: 'Understanding Taxes',
    content: `One of the most eye-opening aspects of this financial plan is the reality of taxation in Ontario, Canada. At a combined federal and provincial tax rate of approximately 38.16%, over $26,800 of a $156,849 gross income is lost to taxes every year — that's roughly $2,222 per month that never reaches your bank account. Understanding marginal tax brackets, the difference between gross and net income, and how deductions like RRSP contributions can reduce taxable income is absolutely critical. Without this knowledge, many young professionals overestimate their spending power, take on debt they cannot sustain, and fail to plan for the significant portion of their earnings that goes directly to the government.`
  },
  {
    title: 'The Power of Investing Early',
    content: `This budget allocates $2,352.74 per month to RRSP contributions and $600 per month to a diversified investment portfolio focused on the S&P 500 and AI-sector equities. The reason is simple: compound interest is the most powerful force in personal finance. At an average annual return of 8%, investments don't just grow — they accelerate. The 10-year savings projection in this plan shows how consistent contributions can snowball into hundreds of thousands of dollars. RRSP contributions also provide immediate tax relief, effectively reducing your taxable income and allowing you to keep more of your money. Starting at a young age gives you the greatest advantage, as time in the market dramatically outperforms trying to time the market.`
  },
  {
    title: 'Key Takeaways',
    content: `This project has been a comprehensive exercise in real-world financial planning. The key lessons are clear: first, a budget is not a restriction — it is a strategy for freedom. Second, taxes are a massive, unavoidable expense that must be understood and planned for. Third, investing early and consistently is the single most impactful financial decision a young professional can make. Fourth, every expense, no matter how small, compounds over time — a $10 monthly subscription is $120 per year, and that $120 invested over 30 years could be worth significantly more. Financial literacy is not taught in most classrooms, and this project bridges that gap by applying real numbers, real research, and real-world financial tools to a practical, forward-looking budget plan.`
  },
];

export default function ReflectionSection() {
  return (
    <section id="reflection" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-mono text-[#3b82f6] tracking-[0.2em] uppercase mb-2">Analysis</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f8fafc] tracking-tight">
            Financial Reflection
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2 max-w-lg">
            Insights and lessons learned from building a real-world financial plan.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#161b22] border border-[#1e293b] rounded-xl p-6 sm:p-8 hover:border-[#3b82f6]/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-[#3b82f6] rounded-full" />
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#f8fafc]">{section.title}</h3>
              </div>
              <p className="text-[#94a3b8] text-sm leading-relaxed font-body">{section.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}