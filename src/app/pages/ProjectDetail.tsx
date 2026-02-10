import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-12">
        <h2 className="font-['Playfair_Display'] text-3xl font-bold mb-4">Project Not Found</h2>
        <Link to="/projects" className="text-orange-700 underline">Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-white text-black px-6 md:px-12 py-8 md:py-16 border-b border-black/10">
         <Link to="/projects" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-8 hover:text-orange-700 transition-colors">
            <ArrowLeft size={12} /> Back to Projects
         </Link>
         
         <div className="max-w-4xl">
             <div className="flex items-center gap-3 mb-6">
                 <div className="w-2 h-2 rounded-full bg-black" />
                 <span className="font-['Inter'] text-xs font-bold tracking-[0.2em] uppercase opacity-60">{project.category}</span>
             </div>
             <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl font-bold mb-8 leading-tight">{project.title}</h1>
             <p className="font-['Inter'] text-lg md:text-xl font-medium leading-relaxed max-w-2xl opacity-80">{project.description}</p>
         </div>
      </div>

      <div className="w-full h-[60vh] md:h-[80vh] bg-[#E0E0D5]">
         <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
      </div>

      <div className="px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
              <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-6 border-b border-black/10 pb-2">Project Details</h3>
              <dl className="grid grid-cols-1 gap-4 text-sm font-['Inter']">
                  <div>
                      <dt className="opacity-50 mb-1">Year</dt>
                      <dd>2023</dd>
                  </div>
                  <div>
                      <dt className="opacity-50 mb-1">Location</dt>
                      <dd>New York, USA</dd>
                  </div>
                  <div>
                      <dt className="opacity-50 mb-1">Services</dt>
                      <dd>Architecture, Interior Design</dd>
                  </div>
              </dl>
          </div>
          <div className="md:col-span-8 font-['Inter'] leading-relaxed opacity-80 space-y-6">
              <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
          </div>
      </div>
    </div>
  );
}
