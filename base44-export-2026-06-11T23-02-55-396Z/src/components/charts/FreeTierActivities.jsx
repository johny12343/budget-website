import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, BookOpen, Dumbbell, Music, Coffee, MapPin, Monitor, Heart, Utensils, Bike, Sun, Film } from 'lucide-react';

const activities = [
  { icon: Wifi, label: 'Public Library Wi-Fi', desc: 'Free high-speed internet + coworking space', tag: 'Productivity' },
  { icon: BookOpen, label: 'Libby / Overdrive', desc: 'Thousands of free e-books & audiobooks with library card', tag: 'Education' },
  { icon: Dumbbell, label: 'Outdoor Calisthenics', desc: 'Parks with outdoor gym equipment across Toronto', tag: 'Fitness' },
  { icon: Music, label: 'Spotify Free / YouTube', desc: 'Ad-supported music & video streaming, zero cost', tag: 'Entertainment' },
  { icon: Coffee, label: 'Tim Hortons Rewards', desc: 'Free coffee after every 7 purchases via app', tag: 'Dining' },
  { icon: MapPin, label: 'Hiking Trails', desc: 'Bruce Trail, Rouge Park — free scenic hikes near GTA', tag: 'Outdoors' },
  { icon: Monitor, label: 'Khan Academy / Coursera Audit', desc: 'Free world-class courses to upskill in any field', tag: 'Education' },
  { icon: Heart, label: 'Community Volunteering', desc: 'Meaningful local impact — no cost, great networking', tag: 'Social' },
  { icon: Utensils, label: 'Meal Prep Sundays', desc: 'Cook bulk meals to slash weekly food spending', tag: 'Savings' },
  { icon: Bike, label: 'Bike Share Toronto', desc: '$15/month or free with select bank memberships', tag: 'Transport' },
  { icon: Sun, label: 'Free Museum Days', desc: 'ROM, AGO offer free/reduced admission select days', tag: 'Culture' },
  { icon: Film, label: 'CBC Gem / Tubi', desc: 'Free ad-supported streaming — movies & TV shows', tag: 'Entertainment' },
];

const tagColors = {
  Productivity: 'bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/15',
  Education: 'bg-[#6366f1]/10 text-[#6366f1] border-[#6366f1]/15',
  Fitness: 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/15',
  Entertainment: 'bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/15',
  Dining: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/15',
  Outdoors: 'bg-[#06b6d4]/10 text-[#06b6d4] border-[#06b6d4]/15',
  Social: 'bg-[#ec4899]/10 text-[#ec4899] border-[#ec4899]/15',
  Savings: 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/15',
  Transport: 'bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/15',
  Culture: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/15',
};

export default function FreeTierActivities() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mt-4 bg-[#161b22] border border-[#1e293b] rounded-xl p-6 sm:p-8"
    >
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h3 className="text-xs font-mono text-[#10b981] tracking-[0.15em] uppercase mb-1">Free Tier</h3>
          <p className="text-[#f8fafc] font-heading text-lg font-bold">Things To Do For Free</p>
          <p className="text-[#94a3b8] text-xs font-mono mt-1">Budget-friendly activities that cost $0</p>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-xs font-mono font-semibold">
          $0 / month
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {activities.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 * i }}
              className="scan-effect flex items-start gap-3 p-3.5 rounded-lg bg-[#0f1117]/60 border border-[#1e293b]/80 hover:border-[#10b981]/20 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#10b981]/8 border border-[#10b981]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#10b981]/15 transition-colors">
                <Icon className="w-3.5 h-3.5 text-[#10b981]/80" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className="text-[#f8fafc] text-sm font-semibold">{item.label}</p>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${tagColors[item.tag] || 'bg-[#94a3b8]/10 text-[#94a3b8] border-[#94a3b8]/15'}`}>
                    {item.tag}
                  </span>
                </div>
                <p className="text-[#94a3b8] text-xs leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}