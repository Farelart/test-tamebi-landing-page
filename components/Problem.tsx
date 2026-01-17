import React from 'react';

const Problem: React.FC = () => {
  return (
    <section className="bg-[#1c1c1c] text-[#f4f4f0] py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        
        {/* Typography Content */}
        <div className="text-center max-w-2xl mb-16 space-y-6">
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">
            proven <br /> impact.
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-lg mx-auto">
            we don't just build software. we deliver <span className="italic text-white">measurable</span> results. speed, commitment, and tailored excellence are built into our core.
          </p>
        </div>

        {/* CSS Phone Mockup */}
        <div className="relative transform hover:scale-[1.02] transition-transform duration-700 ease-out">
          {/* Glow Effect behind phone */}
          <div className="absolute inset-0 bg-white/5 blur-3xl rounded-[3rem] transform scale-95 translate-y-4"></div>

          {/* Phone Frame */}
          <div className="relative w-[320px] h-[600px] md:w-[380px] md:h-[700px] bg-[#1a1a1a] rounded-[3.5rem] border-[6px] border-[#2a2a2a] shadow-2xl overflow-hidden ring-1 ring-white/10 box-border z-10">
            
            {/* Orange Side Buttons */}
            <div className="absolute top-28 -left-[9px] w-[3px] h-10 bg-[#ff4405] rounded-l-sm shadow-[0_0_10px_rgba(255,68,5,0.5)]"></div>
            <div className="absolute top-44 -left-[9px] w-[3px] h-16 bg-[#ff4405] rounded-l-sm"></div>
            <div className="absolute top-36 -right-[9px] w-[3px] h-24 bg-[#2a2a2a] rounded-r-sm"></div>

            {/* Screen Area */}
            <div className="w-full h-full bg-[#ffffff] relative flex flex-col overflow-hidden">
              
              {/* Dynamic Island Area */}
              <div className="absolute top-0 w-full h-14 z-50 flex justify-center pt-3">
                 <div className="w-[120px] h-[35px] bg-black rounded-full flex items-center justify-center gap-3 px-1">
                    <div className="w-2 h-2 rounded-full bg-[#1a1a1a] border border-[#333]"></div>
                    <div className="w-16 h-2 rounded-full bg-[#1a1a1a]"></div>
                 </div>
              </div>

              {/* Status Bar */}
              <div className="w-full flex justify-between items-center px-8 pt-5 pb-2 text-black z-40">
                <span className="text-[13px] font-semibold tracking-wide font-sans">9:41</span>
                <div className="flex gap-1.5 items-end">
                  <div className="w-[3px] h-1.5 bg-black rounded-[1px]"></div>
                  <div className="w-[3px] h-2.5 bg-black rounded-[1px]"></div>
                  <div className="w-[3px] h-3.5 bg-black rounded-[1px]"></div>
                </div>
              </div>

              {/* App Content */}
              <div className="flex-1 flex flex-col items-center justify-center relative px-8 pb-12">
                
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30"></div>
                
                <div className="space-y-14 w-full relative z-10">
                  
                  {/* Stat 1 */}
                  <div className="flex flex-col items-center group">
                    <div className="relative">
                      <div className="text-[5rem] leading-[0.9] font-serif text-black mb-1 tracking-tighter group-hover:scale-105 transition-transform duration-500">
                        3<span className="text-[#ff4405] align-top text-4xl font-sans font-bold ml-1">+</span>
                      </div>
                    </div>
                    <div className="h-[1px] w-12 bg-black/10 my-3"></div>
                    <div className="text-[#ff4405] font-bold text-xs uppercase tracking-[0.2em] mb-1">AI Projects</div>
                    <div className="text-black/40 text-sm font-medium font-serif italic">Tailored solutions</div>
                  </div>

                  {/* Stat 2 */}
                  <div className="flex flex-col items-center group">
                    <div className="relative">
                      <div className="text-[5rem] leading-[0.9] font-serif text-black mb-1 tracking-tighter group-hover:scale-105 transition-transform duration-500">
                        100<span className="text-[#ff4405] text-4xl font-sans font-bold align-top ml-1">%</span>
                      </div>
                    </div>
                    <div className="h-[1px] w-12 bg-black/10 my-3"></div>
                    <div className="text-[#ff4405] font-bold text-xs uppercase tracking-[0.2em] mb-1">Commitment</div>
                    <div className="text-black/40 text-sm font-medium font-serif italic">Results oriented</div>
                  </div>

                  {/* Stat 3 */}
                  <div className="flex flex-col items-center group">
                    <div className="relative">
                      <div className="text-[5rem] leading-[0.9] font-serif text-black mb-1 tracking-tighter group-hover:scale-105 transition-transform duration-500">
                        24<span className="text-[#ff4405] text-4xl font-sans font-bold align-top ml-1">h</span>
                      </div>
                    </div>
                    <div className="h-[1px] w-12 bg-black/10 my-3"></div>
                    <div className="text-[#ff4405] font-bold text-xs uppercase tracking-[0.2em] mb-1">Rapid Response</div>
                    <div className="text-black/40 text-sm font-medium font-serif italic">Personalized support</div>
                  </div>

                </div>
              </div>

              {/* Bottom Fade */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-20"></div>
              
              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-50"></div>
            
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Problem;