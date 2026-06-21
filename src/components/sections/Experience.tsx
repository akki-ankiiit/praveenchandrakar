"use client";

import { motion } from "framer-motion";

export function Experience() {
  const achievements = [
    "Overhauled India's first CM package",
    "Designed and modified mechanical components",
    "Created SolidWorks 3D models",
    "Developed manufacturing drawings",
    "Improved efficiency",
    "Reverse engineered machine parts",
    "Collaborated with Australia, China and South Africa teams"
  ];

  const machines = [
    "Continuous Miner",
    "Shuttle Car",
    "Feeder Breaker",
    "Twin Bolter",
    "Load Haul Dumper"
  ];

  return (
    <section id="experience" className="py-32 px-6 max-w-7xl mx-auto relative border-t border-[var(--color-border)]">
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-[#A0A0A0]">02 //</span>
        <h2 className="text-3xl font-bold uppercase tracking-widest">Operational Experience</h2>
        <div className="h-[1px] flex-1 bg-[var(--color-border)] ml-4"></div>
      </div>

      <div className="relative pl-8 md:pl-0">
        {/* Timeline Line */}
        <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[var(--color-border)] -translate-x-1/2"></div>

        <div className="relative w-full mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center w-full"
          >
            {/* Timeline Node */}
            <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[#050505] border-2 border-[#D9D9D9] rounded-full -translate-x-1/2 mt-1 z-10"></div>
            
            <div className="w-full md:w-1/2 pr-8 md:text-right mb-8 md:mb-0">
              <h3 className="text-3xl font-bold mb-2">TMC</h3>
              <p className="text-[#A0A0A0] font-mono mb-4 text-sm">Senior Engineer (Mechanical) <br/> Aug 2024 – Aug 2025</p>
            </div>

            <div className="w-full md:w-1/2 pl-8 md:pl-12">
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-6 mb-6">
                 <div className="font-mono text-xs text-[#D9D9D9] mb-4 uppercase tracking-widest">Key Achievements</div>
                 <ul className="space-y-3">
                   {achievements.map((item, i) => (
                     <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start text-[#A0A0A0] text-sm"
                     >
                       <span className="text-[#D9D9D9] mr-2">›</span> {item}
                     </motion.li>
                   ))}
                 </ul>
              </div>

              <div className="grid grid-cols-2 gap-2">
                 {machines.map((machine, i) => (
                   <div key={i} className="border border-[var(--color-border)] p-3 text-center group hover:bg-[var(--color-card)] transition-colors cursor-pointer relative overflow-hidden">
                     <div className="absolute inset-0 bg-[var(--color-blueprint)] opacity-0 group-hover:opacity-10 transition-opacity" style={{
                       backgroundImage: `linear-gradient(var(--color-blueprint) 1px, transparent 1px), linear-gradient(90deg, var(--color-blueprint) 1px, transparent 1px)`,
                       backgroundSize: '10px 10px',
                     }}></div>
                     <span className="font-mono text-[10px] text-[#A0A0A0] relative z-10">{machine}</span>
                   </div>
                 ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
