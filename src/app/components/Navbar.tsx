import React from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  toggleMenu: () => void;
  isMenuOpen: boolean;
}

export const Navbar = ({ toggleMenu, isMenuOpen }: NavbarProps) => (
  <nav className="flex items-center justify-between py-4 px-6 md:px-12 bg-white text-black border-b border-black/10 sticky top-0 z-30">
    <div className="hidden md:flex items-center space-x-6 font-['Inter'] text-[10px] md:text-xs uppercase tracking-widest font-medium opacity-60">
      <Link to="/projects" className="hover:opacity-100 transition-opacity">Projects</Link>
      <Link to="/studio" className="hover:opacity-100 transition-opacity">Studio</Link>
      <Link to="/news" className="hover:opacity-100 transition-opacity">News</Link>
      <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
    </div>

    {/* Mobile Brand/Menu Trigger */}
    <div className="flex md:hidden items-center justify-between w-full">
        <Link to="/" className="font-['Inter'] font-black text-xl tracking-tighter">Groth</Link>
        <button onClick={toggleMenu} className="z-50 p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
    </div>

    <div className="hidden md:block">
       <Link to="/contact" className="font-['Inter'] text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-orange-700 transition-colors">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Get in Touch
       </Link>
    </div>
  </nav>
);
