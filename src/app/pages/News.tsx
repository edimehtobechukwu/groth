import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const IMG_NEWS_1 = "https://images.unsplash.com/photo-1763333408639-6073d0587744?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGRldGFpbCUyMG1pbmltYWxpc3QlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNzM4OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_NEWS_2 = "https://images.unsplash.com/photo-1763076470404-23554ef26747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwbWF0ZXJpYWwlMjBzYW1wbGVzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzA3Mzg5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
// Using a duplicate for the third one or a similar architectural detail if we had one, for now reuse 1 for consistency in style or a solid color placeholder effect.
const IMG_NEWS_3 = "https://images.unsplash.com/photo-1765371513276-a74f1ecbcf7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwc3R1ZGlvJTIwb2ZmaWNlJTIwd29ya3NwYWNlJTIwbW9kZXJufGVufDF8fHx8MTc3MDczODk4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

interface NewsItemProps {
    date: string;
    title: string;
    excerpt: string;
    category: string;
    image: string;
}

const NewsItem = ({ date, title, excerpt, category, image }: NewsItemProps) => (
    <div className="group border-b border-black/10 py-12 flex flex-col md:flex-row gap-8 md:gap-12 hover:bg-white/40 transition-colors -mx-6 px-6 md:-mx-12 md:px-12">
        <div className="w-full md:w-1/4 shrink-0">
             <div className="aspect-[3/2] overflow-hidden bg-gray-200">
                <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
             </div>
        </div>
        <div className="flex-1 flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-4 mb-3">
                    <span className="font-['Consolas'] text-xs font-bold text-[#C65D32]">{date}</span>
                    <span className="w-px h-3 bg-black/20"></span>
                    <span className="font-['Inter'] text-[10px] uppercase tracking-widest opacity-50">{category}</span>
                </div>
                <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold mb-4 group-hover:text-[#C65D32] transition-colors">{title}</h2>
                <p className="font-['Inter'] opacity-70 max-w-2xl leading-relaxed mb-6">{excerpt}</p>
            </div>
            <div>
                <a href="#" className="inline-flex items-center gap-2 font-['Inter'] text-[10px] font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                    Read Story <ArrowUpRight size={12} />
                </a>
            </div>
        </div>
    </div>
);

export default function News() {
  const newsItems = [
    {
        date: "MAR 15, 2024",
        category: "AWARDS",
        title: "Groth Wins ArchDaily Building of the Year",
        excerpt: "We are incredibly honored to announce that the Catskills Residence has been selected as the winner in the Residential Architecture category for 2024.",
        image: IMG_NEWS_1
    },
    {
        date: "FEB 02, 2024",
        category: "EXHIBITION",
        title: "Material Memory: Exhibition at The Met",
        excerpt: "Our ongoing research into regenerative clay bricks is currently on display as part of the 'Future Materials' exhibition at the Metropolitan Museum of Art.",
        image: IMG_NEWS_2
    },
    {
        date: "JAN 10, 2024",
        category: "STUDIO",
        title: "Welcoming Sarah Jensen as Design Director",
        excerpt: "After five years of exceptional leadership on our international projects, we are thrilled to appoint Sarah Jensen as our new Design Director.",
        image: IMG_NEWS_3
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="px-6 md:px-12 py-16 md:py-24 bg-white text-black border-b border-black/10">
        <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-bold mb-8">News</h1>
        <p className="font-['Inter'] text-xl opacity-60">Latest updates, press releases, and thoughts from the studio.</p>
      </div>
      <div className="mt-8">
         {newsItems.map((item, idx) => (
             <NewsItem key={idx} {...item} />
         ))}
      </div>
      
      <div className="px-6 md:px-12 py-12 text-center">
          <button className="px-8 py-3 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all font-['Inter'] text-xs font-bold uppercase tracking-widest">
              Load More Articles
          </button>
      </div>
    </div>
  );
}
