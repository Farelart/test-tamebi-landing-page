import React from 'react';
import { TestimonialProps } from '../types';

const TESTIMONIALS: TestimonialProps[] = [
  {
    quote: "Tamebi transformed how we handle our event streams. We went from maintenance hell to shipping features in weeks.",
    author: "Elena Rodriguez",
    role: "CTO",
    company: "FinStream",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    quote: "The developer experience is unmatched. It feels like the tool was reading my mind while I was building our pipeline.",
    author: "David Chen",
    role: "Senior Staff Engineer",
    company: "Nebula AI",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    quote: "We reduced our AWS bill by 40% just by switching our data ingestion layer to Tamebi's serverless edge network.",
    author: "Sarah O'Connor",
    role: "VP of Engineering",
    company: "LogScale",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Loved by builders. <br/>
            Trusted by enterprises.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="flex flex-col justify-between p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800">
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-4 h-4 text-indigo-500 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 text-lg italic leading-relaxed">"{t.quote}"</p>
              </div>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
                <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full grayscale hover:grayscale-0 transition-all duration-300" />
                <div>
                  <h5 className="text-white font-medium">{t.author}</h5>
                  <p className="text-sm text-slate-500">{t.role} at {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;