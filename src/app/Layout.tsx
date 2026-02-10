import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

const MobileMenu = ({ isOpen, closeMenu }: { isOpen: boolean; closeMenu: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed inset-0 bg-[#D0CEBF] z-40 flex flex-col justify-center items-center md:hidden text-black"
      >
        <div className="flex flex-col space-y-8 text-center font-['Playfair_Display'] text-4xl font-bold">
          <Link to="/projects" onClick={closeMenu} className="hover:text-orange-600 transition-colors">Projects</Link>
          <Link to="/studio" onClick={closeMenu} className="hover:text-orange-600 transition-colors">Studio</Link>
          <Link to="/news" onClick={closeMenu} className="hover:text-orange-600 transition-colors">News</Link>
          <Link to="/contact" onClick={closeMenu} className="hover:text-orange-600 transition-colors">Contact</Link>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#D0CEBF] text-[#1a1a1a] font-['Inter'] selection:bg-[#C65D32] selection:text-white flex flex-col relative overflow-x-hidden">
      <MobileMenu isOpen={isMenuOpen} closeMenu={() => setIsMenuOpen(false)} />
      
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Main Content Area */}
        <div className="flex-1 lg:max-w-[calc(100%-320px)] lg:border-r border-black/10 flex flex-col">
           <Navbar toggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
           
           <main className="flex-1">
              <Outlet />
           </main>
           
           <Footer />
        </div>
        
        {/* Sidebar Desktop */}
        <div className="hidden lg:block lg:w-[320px] lg:fixed lg:right-0 lg:top-0 lg:h-screen lg:overflow-y-auto border-l border-black/10 z-10 bg-[#C65D32]">
           <Sidebar />
        </div>

        {/* Mobile Sidebar Content (Stacked at bottom) */}
        <div className="lg:hidden block w-full">
            <Sidebar />
        </div>
      </div>
    </div>
  );
}
