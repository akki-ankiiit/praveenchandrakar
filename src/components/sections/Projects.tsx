"use client";

import { motion } from "framer-motion";
import { ModelViewer } from "@/components/3d/ModelViewer";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  description: string;
  imagePath: string;
  hasModel: boolean;
  specs: string[];
}

const projects: Project[] = [
  {
    id: "solar-air-heater",
    title: "Solar Air Heater",
    description: "Research overview, engineering process, CAD design, and FEA simulation for an optimized solar air heating system.",
    imagePath: "/images/solar_air_heater.png",
    hasModel: true,
    specs: ["CAD Model", "FEA Simulation", "Engineering Drawings"]
  },
  {
    id: "gearbox",
    title: "2 Stage Reduction Gearbox",
    description: "High-precision reduction gearbox with interactive exploded view and material rendering.",
    imagePath: "/images/gearbox.png",
    hasModel: true,
    specs: ["Exploded View", "Material Rendering", "Interactive Rotation"]
  },
  {
    id: "4-cylinder-engine",
    title: "4 Cylinder Engine",
    description: "Complete engine assembly including crankshaft, pistons, and connecting rods with exploded animation.",
    imagePath: "/images/four_cylinder_engine.png",
    hasModel: true,
    specs: ["Crankshaft", "Pistons", "Connecting Rods"]
  },
  {
    id: "v-twin-engine",
    title: "90 Degree V Twin Engine",
    description: "V-Twin engine assembly with advanced technical specifications and mechanical tolerances.",
    imagePath: "/images/v_twin_engine.png",
    hasModel: true,
    specs: ["V-Twin Assembly", "Technical Specs", "Precision Tolerances"]
  },
  {
    id: "bearing-shaft",
    title: "Bearing Shaft",
    description: "Detailed bearing shaft 3D model featuring dimension overlays and technical callouts.",
    imagePath: "/images/bearing_shaft.png",
    hasModel: true,
    specs: ["Dimension Overlay", "Tolerance Analysis"]
  },
  {
    id: "helical-bevel-gear",
    title: "Helical Bevel Gear",
    description: "Interactive gear assembly demonstrating complex mechanical movement and meshing.",
    imagePath: "/images/helical_bevel_gear.png",
    hasModel: true,
    specs: ["Kinematic Animation", "Gear Meshing", "Stress Points"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 border-t border-[var(--color-border)]">
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs text-[#A0A0A0]">03 //</span>
          <h2 className="text-3xl font-bold uppercase tracking-widest">Engineering Showcase</h2>
          <div className="h-[1px] flex-1 bg-[var(--color-border)] ml-4"></div>
        </div>
      </div>

      <div className="flex flex-col gap-32">
        {projects.map((project, index) => (
          <div key={project.id} className="w-full relative">
            <div className="max-w-7xl mx-auto px-6">
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 h-auto lg:h-[600px]`}>
                
                {/* Visual / Media Side */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 h-[400px] lg:h-full relative group cursor-pointer border border-[var(--color-border)] overflow-hidden"
                >
                  <Image 
                    src={project.imagePath} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                       <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/80 px-2 py-1 font-mono text-[10px] uppercase text-[#A0A0A0] border border-[var(--color-border)]">
                    Media File
                  </div>
                </motion.div>

                {/* 3D Model Side */}
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-1/2 h-[500px] lg:h-full flex flex-col"
                >
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                    <p className="text-[#A0A0A0] font-sans">{project.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.specs.map(spec => (
                      <span key={spec} className="px-3 py-1 font-mono text-[10px] uppercase text-[#D9D9D9] border border-[var(--color-border)] bg-[var(--color-surface)]">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex-1 w-full relative">
                    <ModelViewer blueprintMode={index % 2 !== 0} />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
