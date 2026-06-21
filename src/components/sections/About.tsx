"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

function Counter({ target, label }: { target: number, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();
      
      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutExpo = (x: number) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
        
        setCount(Math.floor(easeOutExpo(progress) * target));
        
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          setCount(target);
        }
      };
      
      requestAnimationFrame(update);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col border-l border-[var(--color-border)] pl-4">
      <span className="text-4xl font-mono font-bold text-[#FFFFFF]">{count}+</span>
      <span className="text-xs text-[#A0A0A0] uppercase tracking-widest font-mono mt-1">{label}</span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto relative border-t border-[var(--color-border)]">
      {/* Decorative Technical Elements */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#A0A0A0]"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#A0A0A0]"></div>
      
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-[#A0A0A0]">01 //</span>
        <h2 className="text-3xl font-bold uppercase tracking-widest">System Overview</h2>
        <div className="h-[1px] flex-1 bg-[var(--color-border)] ml-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Professional Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 border border-[var(--color-border)] p-2 bg-[var(--color-card)]"
        >
          <div className="absolute top-4 left-4 font-mono text-[10px] text-[#FFFFFF] z-10 bg-[#050505]/80 px-2 py-1 border border-[var(--color-border)]">
            SUBJECT: P. CHANDRAKAR
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[10px] text-[#A0A0A0] z-10">
            [ENG-DIR-001]
          </div>
          <div className="relative w-full h-full overflow-hidden filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
            <Image 
              src="/images/professional_headshot.jpg"
              alt="Praveen Chandrakar"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Right: Story */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl md:text-4xl font-bold mb-6">
            Praveen Chandrakar is a Mechanical Engineer with expertise in <span className="text-[#A0A0A0]">precision design and system optimization.</span>
          </h3>
          <p className="text-[#A0A0A0] mb-6 text-lg leading-relaxed">
            Experience includes redesigning and improving mining machinery components, creating accurate CAD models, reverse engineering worn components, and improving operational efficiency across international projects.
          </p>

          <div className="flex flex-wrap gap-2 mb-12">
            {["SolidWorks", "ANSYS", "CAD", "Reverse Engineering", "Product Development", "Mining Equipment"].map((skill) => (
              <span key={skill} className="px-3 py-1 border border-[var(--color-border)] text-xs font-mono text-[#D9D9D9] bg-[#0B0B0B]">
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-8">
            <Counter target={5} label="Components Redesigned" />
            <Counter target={5} label="Reverse Engineered" />
            <div className="flex flex-col border-l border-[var(--color-border)] pl-4">
              <span className="text-2xl font-mono font-bold text-[#FFFFFF] mt-1">1st</span>
              <span className="text-xs text-[#A0A0A0] uppercase tracking-widest font-mono mt-2">CM Package Project</span>
            </div>
            <div className="flex flex-col border-l border-[var(--color-border)] pl-4">
              <span className="text-2xl font-mono font-bold text-[#FFFFFF] mt-1">Global</span>
              <span className="text-xs text-[#A0A0A0] uppercase tracking-widest font-mono mt-2">Team Collaboration</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
