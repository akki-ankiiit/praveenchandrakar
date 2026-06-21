"use client";

import { motion } from "framer-motion";
import { ModelViewer } from "@/components/3d/ModelViewer";

export function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background blueprint grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(var(--color-blueprint) 1px, transparent 1px), linear-gradient(90deg, var(--color-blueprint) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          backgroundPosition: 'center center'
        }}
      />

      <div className="z-10 text-center max-w-5xl px-6 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-3 px-4 py-2 border border-[var(--color-border)] rounded-full bg-[#0B0B0B]/80 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#D9D9D9] animate-pulse"></span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#A0A0A0]">System Online</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6"
        >
          Designing Mechanical <br/> <span className="text-[#A0A0A0]">Systems with Precision</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-[#A0A0A0] max-w-2xl mb-12 font-sans"
        >
          Mechanical Design Engineer specializing in SolidWorks, Reverse Engineering, FEA, Product Development and Industrial Engineering.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#projects" className="px-8 py-4 bg-[#FFFFFF] text-[#050505] font-semibold rounded-none hover:bg-[#D9D9D9] transition-colors">
            View Projects
          </a>
          <a href="#" className="px-8 py-4 bg-transparent border border-[var(--color-border)] text-[#FFFFFF] font-semibold rounded-none hover:bg-[#111111] transition-colors">
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* 3D Centerpiece in the background/middle */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40">
         <div className="w-[800px] h-[800px] rounded-full blur-3xl absolute bg-[var(--color-glow)]/10"></div>
         <div className="w-[60vw] h-[60vw] max-w-[800px] max-h-[800px]">
            <ModelViewer blueprintMode={true} />
         </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A0A0A0]">Scroll to assemble</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#A0A0A0] to-transparent"></div>
      </motion.div>
    </section>
  );
}
