import React from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-6 md:px-12 py-16 md:py-24 bg-white text-black border-b border-black/10">
        <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-bold mb-8">Contact</h1>
        <p className="font-['Inter'] text-xl max-w-2xl leading-relaxed opacity-80">
          We are always looking for new challenges and collaborations. <br/>
          Get in touch with us to discuss your next project.
        </p>
      </div>

      <div className="flex flex-col md:flex-row">
          {/* Contact Info & Map Placeholder */}
          <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-black/10 p-6 md:p-12">
              <div className="grid gap-12">
                  <div>
                      <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-6 opacity-50 flex items-center gap-2">
                          <MapPin size={14} /> Visit Us
                      </h3>
                      <address className="font-['Inter'] not-italic text-2xl font-light leading-relaxed">
                          123 Design Avenue, Suite 400<br />
                          SoHo, New York, NY 10012<br />
                          United States
                      </address>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                      <div>
                          <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-4 opacity-50 flex items-center gap-2">
                              <Mail size={14} /> New Business
                          </h3>
                          <a href="mailto:projects@groth.com" className="font-['Inter'] text-lg hover:text-[#C65D32] transition-colors">projects@groth.com</a>
                      </div>
                      <div>
                          <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-4 opacity-50 flex items-center gap-2">
                              <Mail size={14} /> Press
                          </h3>
                          <a href="mailto:press@groth.com" className="font-['Inter'] text-lg hover:text-[#C65D32] transition-colors">press@groth.com</a>
                      </div>
                  </div>
                  
                  <div>
                      <h3 className="font-['Inter'] text-xs font-bold uppercase tracking-widest mb-4 opacity-50 flex items-center gap-2">
                           <Phone size={14} /> Call Us
                      </h3>
                      <a href="tel:+12125550199" className="font-['Inter'] text-lg hover:text-[#C65D32] transition-colors">+1 (212) 555-0199</a>
                  </div>
              </div>
              
              {/* Abstract Map Graphic */}
              <div className="mt-16 w-full aspect-video bg-[#EAE9E0] relative overflow-hidden group grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-4 h-4 bg-[#C65D32] rounded-full animate-ping absolute"></div>
                      <div className="w-4 h-4 bg-[#C65D32] rounded-full relative border-2 border-white"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                      Google Maps
                  </div>
              </div>
          </div>

          {/* Contact Form */}
          <div className="w-full md:w-1/2 p-6 md:p-12 bg-[#F5F4F0]">
              <h3 className="font-['Playfair_Display'] text-3xl font-bold mb-8">Send a Message</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                          <label className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">First Name</label>
                          <input type="text" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-[#C65D32] transition-colors" placeholder="Jane" />
                      </div>
                      <div className="space-y-2">
                          <label className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">Last Name</label>
                          <input type="text" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-[#C65D32] transition-colors" placeholder="Doe" />
                      </div>
                  </div>

                  <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">Email Address</label>
                      <input type="email" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-[#C65D32] transition-colors" placeholder="jane@example.com" />
                  </div>

                  <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">Interest</label>
                      <select className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-[#C65D32] transition-colors appearance-none rounded-none">
                          <option>New Project</option>
                          <option>Press Inquiry</option>
                          <option>Careers</option>
                          <option>Other</option>
                      </select>
                  </div>

                  <div className="space-y-2">
                      <label className="font-['Inter'] text-xs font-bold uppercase tracking-widest opacity-60">Message</label>
                      <textarea rows={4} className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-[#C65D32] transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
                  </div>

                  <div className="pt-4">
                      <button className="group flex items-center gap-4 bg-[#1a1a1a] text-white px-8 py-4 hover:bg-[#C65D32] transition-colors">
                          <span className="font-['Inter'] text-xs font-bold uppercase tracking-widest">Send Message</span>
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                  </div>
              </form>
          </div>
      </div>
    </div>
  );
}
