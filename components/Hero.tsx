import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
        >
          {/* Converted embed URL to direct MP4 URL */}
          <source 
            src="https://res.cloudinary.com/dqy3wjies/video/upload/tamebi_ox4eyh.mp4" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
      </div>

      {/* Content - Bottom Left Alignment */}
      <div className="absolute bottom-0 left-0 z-10 w-full p-8 md:p-16 lg:p-20">
        <div className="max-w-3xl space-y-6">
          
          {/* Headline */}
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-white tracking-tight drop-shadow-lg">
            cutting edge <br/> AI
            at Your Service
          </h1>

          {/* Subhead */}
          <p className="text-xl md:text-2xl text-slate-200 font-medium max-w-xl leading-relaxed drop-shadow-md">
            we help businesses optimize processes and transform through AI, from building autonomous agents to training teams.
          </p>

          {/* CTA */}
          <div className="pt-4">
            <Button variant="accent" size="lg" className="!px-8 !py-4 text-base font-semibold shadow-xl shadow-orange-900/20">
              free consultation
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;