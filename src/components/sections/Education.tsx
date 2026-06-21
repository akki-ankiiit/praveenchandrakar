"use client";

import { motion } from "framer-motion";

export function Education() {
  const coursework = [
    "3D Modelling",
    "FEA",
    "Robotics",
    "Kinematics",
    "Solid Mechanics"
  ];

  return (
    <section id="education" className="py-32 px-6 max-w-7xl mx-auto border-t border-[var(--color-border)]">
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-[#A0A0A0]">05 //</span>
        <h2 className="text-3xl font-bold uppercase tracking-widest">Academic Background</h2>
        <div className="h-[1px] flex-1 bg-[var(--color-border)] ml-4"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none text-9xl font-mono font-bold">
          EDU
        </div>

        <h3 className="text-2xl md:text-4xl font-bold mb-2">Government Engineering College Bilaspur</h3>
        <p className="text-xl text-[#A0A0A0] font-sans mb-8">Bachelor of Technology — Mechanical Engineering</p>

        <div className="border-t border-[var(--color-border)] pt-8">
          <h4 className="font-mono text-xs text-[#D9D9D9] uppercase tracking-widest mb-4">Relevant Coursework</h4>
          <div className="flex flex-wrap gap-3">
            {coursework.map(course => (
              <span key={course} className="px-4 py-2 border border-[var(--color-border)] text-sm font-mono text-[#A0A0A0] bg-[#050505]">
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
