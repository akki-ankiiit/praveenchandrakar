"use client";

import { motion } from "framer-motion";

function Gauge({ label, percentage }: { label: string, percentage: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="var(--color-border)"
            strokeWidth="4"
            fill="transparent"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            stroke="var(--color-primary)"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold">
          {percentage}%
        </div>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#A0A0A0] mt-4 text-center">
        {label}
      </span>
    </div>
  );
}

export function Skills() {
  const categories = [
    {
      name: "CAD & Simulation",
      skills: [
        { name: "SolidWorks", value: 95 },
        { name: "AutoCAD", value: 90 },
        { name: "ANSYS", value: 85 },
        { name: "FEA", value: 88 },
      ]
    },
    {
      name: "Engineering Core",
      skills: [
        { name: "Reverse Engineering", value: 92 },
        { name: "Product Development", value: 88 },
        { name: "Manufacturing Process", value: 85 },
        { name: "Kinematics", value: 80 },
      ]
    },
    {
      name: "Additional Tools",
      skills: [
        { name: "Dynamics 365", value: 75 },
        { name: "Figma", value: 70 },
        { name: "GitHub", value: 65 },
        { name: "3D Modelling", value: 95 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 max-w-7xl mx-auto border-t border-[var(--color-border)]">
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-[#A0A0A0]">04 //</span>
        <h2 className="text-3xl font-bold uppercase tracking-widest">Technical Capabilities</h2>
        <div className="h-[1px] flex-1 bg-[var(--color-border)] ml-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {categories.map((category, idx) => (
          <div key={category.name} className="border border-[var(--color-border)] p-8 bg-[var(--color-surface)] relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-0 group-hover:opacity-50 transition-opacity"></div>
            
            <h3 className="font-mono text-sm uppercase tracking-widest text-[#D9D9D9] mb-8 pb-4 border-b border-[var(--color-border)]">
              {category.name}
            </h3>

            <div className="grid grid-cols-2 gap-8">
              {category.skills.map((skill) => (
                <Gauge key={skill.name} label={skill.name} percentage={skill.value} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
