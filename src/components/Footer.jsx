import React from 'react';
import LumeLogo from '../assets/icons/Lume cafe.png';
export default function Footer() {
  return (
    <footer className="w-full bg-black text-beige/55 py-12 px-4 md:px-8 border-t border-beige/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-3">
            <img src={LumeLogo} alt="Lumé Café Icon" className="h-12 md:h-16 object-contain scale-150 origin-right mr-2" />
            <span className="text-xl font-bold tracking-widest text-gold font-display">LUMÉ CAFÉ</span>
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          </div>
          <p className="text-[10px] tracking-wider uppercase font-light mt-1">
            Where Every Cup Shines.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#hero" className="hover:text-gold transition-colors duration-300">Home</a>
          <a href="#atmosphere" className="hover:text-gold transition-colors duration-300">Ambiance</a>
          <a href="#menu" className="hover:text-gold transition-colors duration-300">Menu</a>
          <a href="#workspace" className="hover:text-gold transition-colors duration-300">Workspace</a>
          <a href="#testimonials" className="hover:text-gold transition-colors duration-300">Reviews</a>
        </div>

        {/* Social Icons & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
            
            {/* Instagram SVG */}
            <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-espresso-dark hover:bg-gold hover:text-espresso flex items-center justify-center transition-all duration-300 border border-beige/10 text-cream">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* Facebook SVG */}
            <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-espresso-dark hover:bg-gold hover:text-espresso flex items-center justify-center transition-all duration-300 border border-beige/10 text-cream">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>

            {/* Twitter SVG */}
            <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full bg-espresso-dark hover:bg-gold hover:text-espresso flex items-center justify-center transition-all duration-300 border border-beige/10 text-cream">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>

          </div>
          <span className="text-[10px] font-light">
            © {new Date().getFullYear()} Lumé Café. All rights reserved.
          </span>
        </div>

      </div>
    </footer>
  );
}
