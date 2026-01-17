import React from 'react';

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We start with a deep consultation to understand your specific needs and identify high-impact AI opportunities.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "We develop a detailed roadmap and select the most suitable technologies for your infrastructure.",
  },
  {
    number: "03",
    title: "Build",
    description: "Our team develops autonomous agents and integrates them into your existing systems with a focus on security.",
  },
  {
    number: "04",
    title: "Deploy",
    description: "We deploy the solution, train your teams, and ensure ongoing support to guarantee successful adoption.",
  }
];

const Methodology: React.FC = () => {
  return (
    <section className="bg-[#f4f4f0] text-[#1c1c1c] py-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Transition Header Style */}
        <div className="text-center mb-24 space-y-4">
           <h2 className="font-serif text-4xl md:text-6xl text-[#ff4405] leading-tight">
             from ideas to impact <br/> 
             <span className="text-[#ff4405]/30 blur-[2px]">in four steps</span>
           </h2>
        </div>

        {/* Methodology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="flex flex-col items-start p-6 border-l-2 border-[#1c1c1c]/10 hover:border-[#ff4405] transition-colors duration-500 group"
            >
              <span className="font-serif text-5xl text-[#1c1c1c]/20 mb-6 group-hover:text-[#ff4405] transition-colors">
                {step.number}
              </span>
              
              <h3 className="font-serif text-2xl font-medium text-[#1c1c1c] mb-3">
                {step.title}
              </h3>
              <p className="text-[#1c1c1c]/60 text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Methodology;