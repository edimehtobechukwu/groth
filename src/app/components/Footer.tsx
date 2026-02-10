import React from 'react';
import { Instagram, Linkedin, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="bg-[#4A4843] text-white py-16 px-6 md:px-12 border-t border-white/10">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1">
            <h2 className="font-['Inter'] font-black text-3xl mb-6">Groth</h2>
            <p className="text-xs opacity-60 max-w-[200px] leading-relaxed">
                Modern architectural and product design studio specializing in consciously designed environments.
            </p>
        </div>
        
        <div className="col-span-1">
             <h4 className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest mb-6 opacity-50">Studio</h4>
             <ul className="space-y-3 text-sm font-['Inter'] opacity-80">
                <li><Link to="/projects" className="hover:text-[#C65D32] transition-colors">Projects</Link></li>
                <li><Link to="/studio" className="hover:text-[#C65D32] transition-colors">About</Link></li>
                <li><Link to="/news" className="hover:text-[#C65D32] transition-colors">News</Link></li>
                <li><Link to="/contact" className="hover:text-[#C65D32] transition-colors">Contact</Link></li>
             </ul>
        </div>
        
        <div className="col-span-1">
             <h4 className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest mb-6 opacity-50">Social</h4>
             <ul className="space-y-3 text-sm font-['Inter'] opacity-80">
                <li><a href="#" className="flex items-center gap-2 hover:text-[#C65D32] transition-colors"><Instagram size={14}/> Instagram</a></li>
                <li><a href="#" className="flex items-center gap-2 hover:text-[#C65D32] transition-colors"><Linkedin size={14}/> LinkedIn</a></li>
             </ul>
        </div>
        
        <div className="col-span-1 flex items-end justify-end">
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center opacity-50 hover:bg-white/10 transition-colors cursor-pointer">
               <Globe size={20} />
            </div>
        </div>
    </div>
    
    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] opacity-40 font-['Inter'] uppercase tracking-wider">
        <p>© 2024 GROTH ARCHITECTURE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
            <Link to="/terms" className="hover:text-white transition-colors">TERMS OF USE</Link>
        </div>
    </div>
  </footer>
);
