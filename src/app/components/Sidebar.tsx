import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import imgImageResearch from "../../assets/b9244c4cb8554dd30fba2d495e00798b4d0b0bf8.png";
import imgHoneycombPattern from "../../assets/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgRectangle from "../../assets/eade9bc5fd80a08eaf575d89b4dc0cece08ba994.png";
import imgSidebarFeature from "../../assets/850440be86ba8d6ba3c2c4e1c62077c641b388c9.png";

export const Sidebar = () => (
    <div className="bg-[#C65D32] text-[#1a1a1a] h-full flex flex-col p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-10 flex-shrink-0">
            <div className="w-3 h-3 bg-[#1a1a1a] mb-6"></div>
            <h3 className="font-['Playfair_Display'] text-4xl font-bold leading-[0.9] tracking-tight">
                Research<br />& Design
            </h3>
        </div>

        {/* Material Lab Card */}
        <div className="mb-12 w-full flex-shrink-0">
            <div className="relative aspect-square w-full p-4 border border-black/5 bg-[#B5522A]/30">
                <div className="relative w-full h-full overflow-hidden">
                    <img src={imgRectangle} alt="Material Lab" className="w-full h-full object-cover opacity-80 mix-blend-multiply filter contrast-125" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <span className="font-['Consolas'] font-bold text-xs leading-tight block text-white/90 drop-shadow-sm tracking-wide">MATERIAL</span>
                            <span className="font-['Consolas'] font-bold text-xs leading-tight block text-white/90 drop-shadow-sm tracking-wide">EXPLORATION</span>
                            <span className="font-['Consolas'] font-bold text-xs leading-tight block text-white/90 drop-shadow-sm tracking-wide">LAB 004</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Text Content */}
        <div className="mb-12 flex-shrink-0">
            <p className="font-['Inter'] text-sm font-bold leading-relaxed mb-6 opacity-90">
                The studio actively engages in Research & Development in Materials.
            </p>
            <p className="font-['Inter'] text-xs leading-relaxed opacity-75 mb-6">
                From bio-plastics to regenerative clay bricks, we are obsessed with sustainability and future-proofing our construction methods.
            </p>
            <Link to="/research" className="inline-flex items-center gap-2 font-['Inter'] text-[10px] font-bold uppercase tracking-widest border-b border-black/20 pb-1 hover:border-black transition-colors">
                Read Paper <ArrowRight size={10} />
            </Link>
        </div>

        {/* Bottom Image */}
        <div className="mt-auto w-full flex-shrink-0">
            <div className="aspect-[4/5] overflow-hidden w-full relative">
                <img src={imgImageResearch} alt="Research" className="w-full h-full object-cover grayscale-[0.2]" />
            </div>
        </div>
    </div>
);
