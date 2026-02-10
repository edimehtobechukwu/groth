import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// Using images found from Unsplash
const IMG_STUDIO = "https://images.unsplash.com/photo-1765371513276-a74f1ecbcf7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwc3R1ZGlvJTIwb2ZmaWNlJTIwd29ya3NwYWNlJTIwbW9kZXJufGVufDF8fHx8MTc3MDczODk4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
const IMG_TEAM = "https://images.unsplash.com/photo-1765378025264-ca795700291f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3RzJTIwd29ya2luZyUyMHRvZ2V0aGVyJTIwdGVhbXxlbnwxfHx8fDE3NzA3Mzg5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const TeamMember = ({ name, role }: { name: string; role: string }) => (
    <div className="border-b border-black/10 py-6 flex items-center justify-between group cursor-pointer hover:bg-white/50 transition-colors">
        <div>
            <h4 className="font-['Playfair_Display'] text-xl font-bold">{name}</h4>
            <p className="font-['Inter'] text-xs uppercase tracking-widest opacity-60 mt-1">{role}</p>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-2 duration-300">
            <ArrowRight size={16} />
        </div>
    </div>
);

export default function Studio() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="px-6 md:px-12 py-16 md:py-24 bg-white text-black border-b border-black/10">
        <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-bold mb-8">Studio</h1>
        <p className="font-['Inter'] text-xl md:text-2xl max-w-4xl leading-relaxed opacity-80 font-light">
          Groth is a multidisciplinary design practice founded on the principles of <span className="italic font-serif text-[#C65D32]">material honesty</span> and <span className="italic font-serif text-[#C65D32]">sustainable innovation</span>. We believe architecture is an act of optimism.
        </p>
      </div>

      {/* Main Image */}
      <div className="w-full h-[60vh] bg-[#E0E0D5]">
        <img src={IMG_STUDIO} alt="Groth Studio Workspace" className="w-full h-full object-cover" />
      </div>

      {/* Philosophy Section */}
      <div className="px-6 md:px-12 py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
              <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-6 opacity-50 sticky top-24">Our Approach</h3>
          </div>
          <div className="md:col-span-8 space-y-8 font-['Inter'] text-lg leading-relaxed opacity-80">
              <p>
                  Founded in 2012, Groth has established a reputation for crafting spaces that are deeply rooted in their context. Our process begins not with a sketch, but with a conversation—understanding the unique needs of our clients and the specific qualities of the site.
              </p>
              <p>
                  We are committed to a design methodology that prioritizes longevity. By selecting materials that age gracefully and implementing systems that minimize energy consumption, we create buildings that stand the test of time, both aesthetically and performatively.
              </p>
              <p>
                  Our work spans scales, from private residential retreats to large-scale public institutions, yet the thread that connects them all is an unwavering attention to detail and a celebration of light, shadow, and materiality.
              </p>
          </div>
      </div>

      {/* Team Section */}
      <div className="bg-[#EAE9E0] px-6 md:px-12 py-24">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
                <img src={IMG_TEAM} alt="Team collaboration" className="w-full aspect-[4/3] object-cover mb-8" />
                <h3 className="font-['Playfair_Display'] text-4xl font-bold mb-6">The Collective</h3>
                <p className="font-['Inter'] opacity-70 mb-8 max-w-md">
                    We are a diverse team of architects, designers, and thinkers. Our collaborative culture fosters innovation and allows us to tackle complex challenges from multiple perspectives.
                </p>
                <a href="#" className="inline-flex items-center gap-2 font-['Inter'] text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-orange-700 hover:border-orange-700 transition-colors">
                    Join Our Team <ArrowRight size={12} />
                </a>
            </div>
            
            <div className="flex flex-col">
                <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-8 opacity-50">Leadership</h3>
                <TeamMember name="Cire Houne" role="Principal Architect" />
                <TeamMember name="Nivlek Hemide" role="Design Director" />
                <TeamMember name="Eniak GK" role="Technical Lead" />
                <TeamMember name="Yendys Hemide" role="Senior Interior Designer" />
                <TeamMember name="Mad Vibe 3D" role="3D Design Lead" />
            </div>
         </div>
      </div>
      
       {/* Stats / Awards Placeholder */}
       <div className="px-6 md:px-12 py-24 border-t border-black/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
                {[
                    { number: "12", label: "Years of Practice" },
                    { number: "45+", label: "Completed Projects" },
                    { number: "08", label: "Design Awards" },
                    { number: "100%", label: "Carbon Neutral" }
                ].map((stat, idx) => (
                    <div key={idx}>
                        <div className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold text-[#C65D32] mb-2">{stat.number}</div>
                        <div className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">{stat.label}</div>
                    </div>
                ))}
            </div>
       </div>
    </div>
  );
}
