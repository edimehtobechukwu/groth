import React from 'react';
import { ArrowDown, FileText, Share2 } from 'lucide-react';

const IMG_RESEARCH = "https://images.unsplash.com/photo-1763076470404-23554ef26747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwbWF0ZXJpYWwlMjBzYW1wbGVzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzA3Mzg5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

export default function Research() {
  return (
    <div className="min-h-screen">
       <div className="px-6 md:px-12 py-16 md:py-24 bg-[#C65D32] text-black border-b border-black/10 relative overflow-hidden">
        {/* Background Pattern Effect */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
                 backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
                 backgroundSize: '20px 20px',
                 backgroundPosition: '0 0, 10px 10px'
             }}
        />
        
        <div className="relative z-10">
            <span className="font-['Consolas'] font-bold text-xs mb-4 block opacity-60">RESEARCH PAPER: VOL. 004</span>
            <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-bold mb-8">Research<br/>& Design</h1>
            <p className="font-['Inter'] text-xl max-w-2xl leading-relaxed opacity-80 font-medium border-l-4 border-black/20 pl-6">
            "Regenerative Structures: Exploring the intersection of bio-composites and traditional masonry in modern urban environments."
            </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/4 px-6 md:px-12 py-16 border-r border-black/10">
             <div className="prose prose-lg max-w-none font-['Inter']">
                 <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-8">Material Exploration Lab 004</h2>
                 
                 <div className="float-right ml-8 mb-8 w-1/2">
                     <img src={IMG_RESEARCH} alt="Material Samples" className="w-full rounded-sm grayscale hover:grayscale-0 transition-all duration-500" />
                     <p className="text-xs mt-2 opacity-50 font-['Consolas']">Fig 1.1: Compressed earth block samples with bio-binder.</p>
                 </div>

                 <h3 className="text-xl font-bold uppercase tracking-widest mb-4">Abstract</h3>
                 <p className="mb-8 opacity-80 leading-relaxed">
                     The construction industry is responsible for a significant portion of global carbon emissions. This research paper investigates the potential of locally sourced, bio-based additives to enhance the structural integrity and thermal performance of unfired earth bricks. By revisiting ancient techniques through the lens of modern chemistry, we aim to develop a building material that is not only carbon-neutral but carbon-negative.
                 </p>

                 <h3 className="text-xl font-bold uppercase tracking-widest mb-4">Key Findings</h3>
                 <ul className="list-disc pl-5 space-y-4 mb-8 opacity-80">
                     <li>Bio-polymers derived from agricultural waste increased compressive strength by 40%.</li>
                     <li>Thermal mass properties were retained while reducing overall material weight by 15%.</li>
                     <li>The production process requires zero fossil fuels, utilizing solar drying methods.</li>
                 </ul>

                 <h3 className="text-xl font-bold uppercase tracking-widest mb-4">Conclusion</h3>
                 <p className="mb-8 opacity-80 leading-relaxed">
                     The integration of bio-composites into vernacular masonry offers a scalable solution for sustainable urban development. Further testing is required to standardize the mixture for varied climatic conditions, but initial results are promising for non-structural partition walls and low-rise load-bearing structures.
                 </p>
             </div>
          </div>

          <div className="w-full md:w-1/4 bg-[#EAE9E0] p-8">
              <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-6 border-b border-black/10 pb-2">Downloads</h3>
              
              <div className="space-y-4 mb-12">
                  <a href="#" className="flex items-center gap-4 group">
                      <div className="w-10 h-10 bg-white border border-black/10 flex items-center justify-center group-hover:bg-[#C65D32] group-hover:text-white transition-colors">
                          <FileText size={20} />
                      </div>
                      <div>
                          <p className="font-bold text-sm">Full Report</p>
                          <p className="text-[10px] opacity-60">PDF, 4.2 MB</p>
                      </div>
                      <ArrowDown size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>

                  <a href="#" className="flex items-center gap-4 group">
                      <div className="w-10 h-10 bg-white border border-black/10 flex items-center justify-center group-hover:bg-[#C65D32] group-hover:text-white transition-colors">
                          <FileText size={20} />
                      </div>
                      <div>
                          <p className="font-bold text-sm">Data Sheet</p>
                          <p className="text-[10px] opacity-60">XLSX, 1.1 MB</p>
                      </div>
                      <ArrowDown size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
              </div>

              <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-6 border-b border-black/10 pb-2">Share</h3>
              <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                      <Share2 size={16} />
                  </button>
              </div>
          </div>
      </div>
    </div>
  );
}
