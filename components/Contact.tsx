import React from 'react';
import Button from './Button';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="bg-[#f4f4f0] text-[#1c1c1c] py-24 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left: Content */}
          <div className="space-y-8 pt-8">
            <div className="space-y-6">
               <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4405] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff4405]"></span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#1c1c1c]/50">Accepting new partnerships</span>
               </div>
               <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight">
                let's build <br/>
                the <span className="italic text-[#ff4405]">future.</span>
              </h2>
            </div>
            
            <p className="text-sm md:text-xl text-[#1c1c1c]/60 max-w-md leading-relaxed font-light">
              Ready to deploy autonomous agents? We are ready to engineer your transformation.
            </p>

            <div className="flex flex-col gap-8 pt-12 border-t border-[#1c1c1c]/10">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-[#1c1c1c]/10 flex items-center justify-center group-hover:bg-[#ff4405] group-hover:border-[#ff4405] transition-all duration-300 bg-white">
                  <Mail className="w-6 h-6 text-[#1c1c1c] group-hover:text-white transition-colors" />
                </div>
                <div>
                   <span className="block text-xs uppercase tracking-widest text-[#1c1c1c]/40 mb-1">Email us</span>
                   <span className="font-serif text-lg group-hover:text-[#ff4405] transition-colors">contact@tamebi.ai</span>
                </div>
              </div>
              
               <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-[#1c1c1c]/10 flex items-center justify-center group-hover:bg-[#ff4405] group-hover:border-[#ff4405] transition-all duration-300 bg-white">
                  <Phone className="w-6 h-6 text-[#1c1c1c] group-hover:text-white transition-colors" />
                </div>
                <div>
                   <span className="block text-xs uppercase tracking-widest text-[#1c1c1c]/40 mb-1">Call us</span>
                   <span className="font-serif text-lg group-hover:text-[#ff4405] transition-colors">+229 01 44 91 29 50</span>
                </div>
              </div>

               <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-[#1c1c1c]/10 flex items-center justify-center group-hover:bg-[#ff4405] group-hover:border-[#ff4405] transition-all duration-300 bg-white">
                  <MapPin className="w-6 h-6 text-[#1c1c1c] group-hover:text-white transition-colors" />
                </div>
                <div>
                   <span className="block text-xs uppercase tracking-widest text-[#1c1c1c]/40 mb-1">Visit us</span>
                   <span className="font-serif text-lg group-hover:text-[#ff4405] transition-colors">Avotrou, Cotonou, Bénin</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="relative">
             {/* Decorative Blur */}
             <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#ff4405]/10 rounded-full blur-3xl pointer-events-none"></div>
             
             <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-[#1c1c1c]/5 border border-[#1c1c1c]/5 relative transform transition-transform hover:-translate-y-2 duration-500">
                <h3 className="font-serif text-4xl mb-8 text-[#1c1c1c]">Send a message</h3>
                
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-[#1c1c1c]/40 pl-1">First Name</label>
                        <input type="text" className="w-full bg-[#f4f4f0] border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#ff4405]/20 focus:bg-white transition-all text-lg placeholder:text-[#1c1c1c]/20 outline-none" placeholder="Jane" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-[#1c1c1c]/40 pl-1">Last Name</label>
                        <input type="text" className="w-full bg-[#f4f4f0] border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#ff4405]/20 focus:bg-white transition-all text-lg placeholder:text-[#1c1c1c]/20 outline-none" placeholder="Doe" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#1c1c1c]/40 pl-1">Email Address</label>
                      <input type="email" className="w-full bg-[#f4f4f0] border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#ff4405]/20 focus:bg-white transition-all text-lg placeholder:text-[#1c1c1c]/20 outline-none" placeholder="jane@company.com" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#1c1c1c]/40 pl-1">Project Details</label>
                      <textarea rows={4} className="w-full bg-[#f4f4f0] border-0 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#ff4405]/20 focus:bg-white transition-all text-lg placeholder:text-[#1c1c1c]/20 outline-none resize-none" placeholder="Tell us about your goals..."></textarea>
                    </div>

                    <div className="pt-2">
                      <Button variant="accent" size="lg" className="w-full !py-5 text-lg justify-between group rounded-2xl shadow-lg shadow-[#ff4405]/20">
                        <span>Start Transformation</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                </form>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;