import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="bg-[#1c1c1c] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 text-center">
          
          {/* Stat 1 */}
          <div className="group cursor-default">
            <div className="font-serif text-6xl md:text-7xl text-white mb-2 group-hover:text-[#ff4405] transition-colors duration-300">
              3+
            </div>
            <div className="text-white/60 font-medium tracking-wide text-sm font-sans uppercase">
              Years of Research
            </div>
          </div>

          {/* Stat 2 */}
          <div className="group cursor-default">
            <div className="font-serif text-6xl md:text-7xl text-white mb-2 group-hover:text-[#ff4405] transition-colors duration-300">
              100%
            </div>
            <div className="text-white/60 font-medium tracking-wide text-sm font-sans uppercase">
              Uptime Guarantee
            </div>
          </div>

          {/* Stat 3 */}
          <div className="group cursor-default">
            <div className="font-serif text-6xl md:text-7xl text-white mb-2 group-hover:text-[#ff4405] transition-colors duration-300">
              &lt;24h
            </div>
            <div className="text-white/60 font-medium tracking-wide text-sm font-sans uppercase">
              Integration Time
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stats;