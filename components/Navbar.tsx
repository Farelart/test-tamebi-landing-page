import React from 'react';
import Button from './Button';
import { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: 'Blog', href: '#' },
  { label: 'Desktop', href: '#' },
  { label: 'Device', href: '#' },
  { label: 'About Us', href: '#' },
];

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-[#18181b]/90 backdrop-blur-xl border border-white/10 rounded-full py-2 pl-6 pr-2 flex items-center gap-8 sm:gap-12 shadow-2xl shadow-black/50">
        
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <img 
            src="https://res.cloudinary.com/dqy3wjies/image/upload/v1768673892/tree_inverted-removebg-preview_mg0y9k.png" 
            alt="Tamebi Logo" 
            className="h-10 w-auto object-contain"
          />
          <span className="text-xl font-medium tracking-tight text-white">
            tamebi
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div>
          <Button variant="accent" size="sm" className="font-semibold !px-6 !py-2.5 text-sm">
            free consultation
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;