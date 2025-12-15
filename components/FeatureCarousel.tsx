import React, { useState, useEffect } from 'react';
import { INITIAL_SLIDES } from '../constants';
import { generateFeatureDescription } from '../services/geminiService';
import { Sparkles, RefreshCw } from 'lucide-react';

export const FeatureCarousel: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slides, setSlides] = useState(INITIAL_SLIDES);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Initial load enhancement
  useEffect(() => {
    const enhanceContent = async () => {
      const slide = slides[activeSlide];
      // Only auto-generate if description is placeholder-like or strictly equal to initial
      if (slide.id !== 1 && slide.description === INITIAL_SLIDES[slide.id-1].description) {
         try {
           const newDesc = await generateFeatureDescription(slide.title);
           setSlides(prev => prev.map(s => s.id === slide.id ? { ...s, description: newDesc } : s));
         } catch (e) {
           // Fallback silently
         }
      }
    };
    enhanceContent();
  }, [activeSlide]); // Removed slides dependency to prevent infinite loops

  const handleRegenerate = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRegenerating) return;

    setIsRegenerating(true);
    const slide = slides[activeSlide];
    
    try {
      const newDesc = await generateFeatureDescription(slide.title, true); // Pass true to force variety
      setSlides(prev => prev.map(s => s.id === slide.id ? { ...s, description: newDesc } : s));
    } catch (error) {
      console.error("Failed to regenerate", error);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleDotClick = (index: number) => {
    if (index === activeSlide) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveSlide(index);
      setIsAnimating(false);
    }, 300);
  };

  const currentSlide = slides[activeSlide];

  return (
    <div className="flex-1 bg-cream-light p-8 md:p-12 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-10 text-accent-orange opacity-20">
         <Sparkles size={64} />
      </div>

      <div className={`flex flex-col items-center max-w-md text-center transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        {/* Illustration Container */}
        <div className="w-56 h-56 md:w-80 md:h-80 bg-white border-2 border-ink mb-8 relative shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] overflow-hidden flex items-center justify-center group">
            <img 
              src={`https://picsum.photos/400/400?random=${currentSlide.id}`} 
              alt={currentSlide.imageAlt}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
             {/* Overlay to tint it slightly cream to match aesthetic */}
            <div className="absolute inset-0 bg-accent-orange/10 mix-blend-multiply pointer-events-none"></div>
        </div>

        {/* Text Content */}
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-4 leading-tight">
          {currentSlide.title}
        </h2>
        
        <div className="relative group">
          <p className="text-ink-light text-sm md:text-base leading-relaxed font-sans max-w-sm min-h-[60px]">
            {currentSlide.description}
          </p>
          
          <button 
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="mt-2 flex items-center justify-center gap-2 mx-auto text-xs font-mono font-bold text-accent-orange hover:text-[#e55a2b] transition-colors disabled:opacity-50"
          >
            <RefreshCw size={12} className={isRegenerating ? "animate-spin" : ""} />
            {isRegenerating ? "REMIXING..." : "REMIX DESCRIPTION"}
          </button>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex space-x-3 mt-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeSlide === index 
                ? 'w-8 bg-ink' 
                : 'w-2 bg-ink/30 hover:bg-ink/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};