import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Cpu, 
  BarChart3, 
  Layers, 
  Globe2 
} from 'lucide-react';
import { FeatureProps } from '../types';

const FEATURES: FeatureProps[] = [
  {
    title: "Real-time Orchestration",
    description: "Sync data across 100+ integrations with sub-millisecond latency. No lag, no data loss.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />
  },
  {
    title: "Bank-Grade Security",
    description: "SOC2 Type II certified. End-to-end encryption for data in transit and at rest.",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "AI-Powered Insights",
    description: "Built-in anomaly detection models that learn your data patterns automatically.",
    icon: <Cpu className="w-6 h-6 text-indigo-400" />
  },
  {
    title: "Instant Analytics",
    description: "Visualize throughput, error rates, and latency in a beautiful, customizable dashboard.",
    icon: <BarChart3 className="w-6 h-6 text-pink-400" />
  },
  {
    title: "Infinite Scalability",
    description: "Serverless architecture that scales from zero to millions of events per second.",
    icon: <Layers className="w-6 h-6 text-blue-400" />
  },
  {
    title: "Global Edge Network",
    description: "Deploy your pipelines to 35+ regions worldwide with a single click.",
    icon: <Globe2 className="w-6 h-6 text-cyan-400" />
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-3">Platform</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Everything you need to <br /> scale your data
          </h3>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            We've abstracted away the complexity of distributed systems so you can focus on your business logic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <div 
              key={idx}
              className="group p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;