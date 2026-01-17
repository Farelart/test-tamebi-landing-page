import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Strategy & Consulting",
    desc: "Audit of current processes."
  },
  {
    title: "Generative Agents",
    desc: "Autonomous task execution."
  },
  {
    title: "Product Dev",
    desc: "Native AI integration."
  },
  {
    title: "Custom Training",
    desc: "Upskilling your workforce."
  }
];

const Expertise: React.FC = () => {
  return (
    <section className="bg-[#1c1c1c] py-32">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <h2 className="font-serif text-5xl md:text-6xl text-[#f4f4f0]">
            challenges, <br /> 
            <span className="text-[#ff4405] italic">solved.</span>
          </h2>
          <p className="text-white/50 max-w-sm text-lg pb-2">
            We don't just build software. We build the intelligence that runs it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="group bg-white/5 hover:bg-[#ff4405] p-8 md:p-12 rounded-3xl transition-all duration-500 cursor-pointer flex justify-between items-center"
            >
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-white group-hover:text-black transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-white/40 group-hover:text-black/70 transition-colors">
                  {service.desc}
                </p>
              </div>
              <ArrowUpRight className="w-8 h-8 text-white/20 group-hover:text-black transition-colors" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Expertise;