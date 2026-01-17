import React from 'react';
import { Github, Twitter, Linkedin, Youtube, Bookmark } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1c1c1c] border-t border-[#f4f4f0]/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-6 space-y-6">
            <h3 className="font-serif text-3xl font-bold text-[#f4f4f0]">
              tamebi<span className="text-[#ff4405]">.ai</span>
            </h3>
            <p className="text-[#f4f4f0]/60 text-lg max-w-sm leading-relaxed font-light">
              The autonomous agent infrastructure propelling Africa into the AI future.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="text-[#f4f4f0] font-bold tracking-widest text-xs uppercase mb-8">
              HOME & LINKS
            </h4>
            <ul className="space-y-4">
              {['Home', 'Our Approach', 'Our Services', 'Blog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#f4f4f0]/60 hover:text-[#ff4405] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[#f4f4f0] font-bold tracking-widest text-xs uppercase mb-8">
              CONTACT
            </h4>
            <div className="space-y-4 mb-8">
              <a href="mailto:contact@tamebi.ai" className="block text-[#f4f4f0]/60 hover:text-[#ff4405] transition-colors">
                contact@tamebi.ai
              </a>
              <p className="text-[#f4f4f0]/60">Avotrou, Cotonou, Bénin</p>
            </div>
            
            <div className="flex gap-3">
              {[Linkedin, Twitter, Youtube, Bookmark, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-[#f4f4f0]/5 flex items-center justify-center text-[#f4f4f0]/60 hover:bg-[#ff4405] hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#f4f4f0]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#f4f4f0]/40 text-sm">
            © 2026 Tamebi. All rights reserved.
          </p>
          <p className="text-[#f4f4f0]/40 text-sm hover:text-[#ff4405] cursor-pointer transition-colors">
            Made by Tamebi
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;