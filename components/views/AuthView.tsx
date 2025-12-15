import React from 'react';
import { FeatureCarousel } from '../FeatureCarousel';
import { SignUpForm } from '../SignUpForm';

export const AuthView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col md:flex-row w-full h-full overflow-hidden">
      {/* Left Panel: Carousel/Feature Highlight */}
      <div className="hidden md:flex md:w-1/2 border-r border-ink">
        <FeatureCarousel />
      </div>

      {/* Right Panel: Auth Form */}
      <div className="w-full md:w-1/2 h-full relative">
         <SignUpForm />
      </div>
    </div>
  );
};