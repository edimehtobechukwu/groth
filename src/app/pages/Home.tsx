import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import svgPaths from "../../imports/svg-imvbolf7bk";
import { projects } from '../data';

const Hero = () => (
  <div className="relative px-6 md:px-12 pt-12 md:pt-24 pb-24 border-b border-black/10 bg-white text-black">
    <div className="relative mb-16 md:mb-24">
      <h1 className="font-['Inter'] font-black text-[18vw] md:text-[160px] leading-[0.8] tracking-[-0.05em]">
        Groth
        <span className="text-xl md:text-3xl font-black align-top absolute top-[10%] -mr-8">TM</span>
      </h1>

      {/* Rotated Cube Diagram */}
      <div className="absolute right-0 top-0 md:top-[-20px] w-24 h-24 md:w-64 md:h-64 rotate-12 pointer-events-none">
        <div className="border border-black/20 p-4 w-full h-full flex items-center justify-center bg-white/50 backdrop-blur-sm">
          <svg viewBox="0 0 271 271" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-1-inside-1_10_2883" fill="white">
              <path d="M47.3464 0L270.093 47.3464L222.747 270.093L2.10342e-05 222.747L47.3464 0Z" />
            </mask>
            <path d="M47.3464 0L47.5543 -0.978148L46.5761 -1.18606L46.3682 -0.207912L47.3464 0ZM270.093 47.3464L271.072 47.5543L271.28 46.5761L270.301 46.3682L270.093 47.3464ZM222.747 270.093L222.539 271.072L223.517 271.28L223.725 270.301L222.747 270.093ZM2.10342e-05 222.747L-0.978127 222.539L-1.18604 223.517L-0.207891 223.725L2.10342e-05 222.747ZM47.3464 0L47.1385 0.978148L269.886 48.3245L270.093 47.3464L270.301 46.3682L47.5543 -0.978148L47.3464 0ZM270.093 47.3464L269.115 47.1384L221.769 269.886L222.747 270.093L223.725 270.301L271.072 47.5543L270.093 47.3464ZM222.747 270.093L222.955 269.115L0.207933 221.769L2.10342e-05 222.747L-0.207891 223.725L222.539 271.072L222.747 270.093ZM2.10342e-05 222.747L0.978169 222.955L48.3245 0.207912L47.3464 0L46.3682 -0.207912L-0.978127 222.539L2.10342e-05 222.747Z" fill="black" fillOpacity="0.2" mask="url(#path-1-inside-1_10_2883)" />
            <path d="M146.735 80.056L195.882 119.24L182.245 183.396L121.41 199.203L72.2636 160.019L85.9003 95.8627L146.735 80.056Z" stroke="black" strokeWidth="2.81096" />
            <path d="M146.735 80.056L135.047 135.047L182.245 183.396" stroke="black" strokeWidth="2.81096" />
            <path d="M135.047 135.047L85.9003 95.8627" stroke="black" strokeWidth="2.81096" />
            <path d="M131.151 153.377C141.274 155.529 151.225 149.066 153.377 138.943C155.529 128.819 149.066 118.868 138.943 116.716C128.819 114.565 118.868 121.027 116.717 131.151C114.565 141.274 121.027 151.225 131.151 153.377Z" stroke="black" strokeWidth="2.81096" strokeDasharray="3.75 3.75" />
          </svg>
        </div>
      </div>
    </div>

    <div className="max-w-3xl pl-2 md:pl-12 border-l-2 border-black/5">
      <p className="font-['Inter'] text-lg md:text-2xl font-medium leading-relaxed">
        <span className="font-bold">Groth </span>
        is an architectural and product design studio specializing in consciously designed environments for businesses, nonprofits, and people.
      </p>
    </div>
  </div>
);

interface ProjectCardProps {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  svgIconPath?: string;
}

const ProjectCard = ({ id, category, title, description, image, svgIconPath }: ProjectCardProps) => (
  <div className="mb-32 group text-[#1a1a1a]">
    <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8 px-2">
      {/* Icon */}
      <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 pt-2 opacity-80 text-black">
        {svgIconPath ? (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={svgIconPath} vectorEffect="non-scaling-stroke" />
          </svg>
        ) : (
          <div className="border border-black w-full h-full rotate-45" />
        )}
      </div>

      {/* Text Content */}
      <div className="max-w-2xl pt-2">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 rounded-full bg-black" />
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">{category}</span>
        </div>
        <h3 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold mb-5 leading-tight">
          <Link to={`/projects/${id}`} className="hover:text-orange-700 transition-colors">{title}</Link>
        </h3>
        <p className="font-['Inter'] text-sm md:text-base leading-relaxed opacity-80 mb-6 font-light">{description}</p>

        <Link to={`/projects/${id}`} className="inline-flex items-center gap-2 font-['Inter'] text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-orange-700 hover:border-orange-700 transition-colors group-hover:pl-2 transition-all">
          View Project <ArrowRight size={12} />
        </Link>
      </div>
    </div>

    {/* Image */}
    <Link to={`/projects/${id}`} className="block overflow-hidden rounded-sm bg-[#E0E0D5] relative w-full h-[60vh] md:h-[850px] cursor-pointer">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
      />
    </Link>
  </div>
);

export default function Home() {
  return (
    <>
      <Hero />
      <div className="px-6 md:px-12 py-16">
        <div className="flex items-center justify-between mb-24 border-b border-black/20 pb-4">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold">Projects</h2>
          <span className="font-['Consolas'] text-[10px] tracking-widest hidden md:block uppercase opacity-80">© Selected Works 2023-2024</span>
        </div>

        <div>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              category={project.category}
              title={project.title}
              description={project.description}
              image={project.image}
              svgIconPath={project.svgIcon}
            />
          ))}
        </div>
      </div>
    </>
  );
}
