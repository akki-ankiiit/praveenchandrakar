"use client";

import { motion } from "framer-motion";

export function Contact() {
  return (
    <footer id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-[var(--color-border)] mb-16">
      <div className="flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
            Let&apos;s Build <br/> <span className="text-[#A0A0A0]">Better Machines</span>
          </h2>
          <div className="w-24 h-[1px] bg-[#FFFFFF] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full max-w-4xl text-left border border-[var(--color-border)] p-8 md:p-12 bg-[var(--color-surface)]">
          <div>
             <h4 className="font-mono text-[10px] text-[#A0A0A0] uppercase tracking-widest mb-4">Location</h4>
             <p className="text-sm font-mono text-[#FFFFFF]">India</p>
          </div>
          <div>
             <h4 className="font-mono text-[10px] text-[#A0A0A0] uppercase tracking-widest mb-4">Contact</h4>
             <a href="mailto:praveenchandrakar03@gmail.com" className="text-sm font-mono text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors block mb-2 break-all">praveenchandrakar03@gmail.com</a>
             <a href="tel:+919993648155" className="text-sm font-mono text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors block">+91 99936 48155</a>
          </div>
          <div>
             <h4 className="font-mono text-[10px] text-[#A0A0A0] uppercase tracking-widest mb-4">Social</h4>
             <a href="#" className="text-sm font-mono text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors block mb-2">LinkedIn</a>
             <a href="#" className="text-sm font-mono text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors">GitHub</a>
          </div>
          <div>
             <h4 className="font-mono text-[10px] text-[#A0A0A0] uppercase tracking-widest mb-4">Files</h4>
             <a href="#" className="text-sm font-mono text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors flex items-center gap-2">
               Download Resume
               <span className="text-[10px]">↓</span>
             </a>
          </div>
        </div>
      </div>
      
      <div className="mt-32 text-center font-mono text-[10px] text-[#555555] uppercase tracking-widest">
        © {new Date().getFullYear()} Praveen Chandrakar. All rights reserved. <br/> System Designed for Precision.
      </div>
    </footer>
  );
}
