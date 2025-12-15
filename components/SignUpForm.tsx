import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { GoogleIcon, FacebookIcon, AppleIcon } from '../constants';

export const SignUpForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => setLoading(false), 2000);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="flex-1 bg-cream border-l-0 md:border-l border-ink p-8 md:p-16 flex flex-col justify-center h-full overflow-y-auto">
      <div className="max-w-sm mx-auto w-full py-8">
        <div className="mb-10 text-center md:text-left">
          <h2 className="font-serif text-3xl font-bold text-ink mb-2">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p className="text-ink-light text-sm">
            {isLogin 
              ? 'Enter your details to access your library.' 
              : 'One subscription for Litverse, Recognotes, and Sparks.'}
          </p>
        </div>

        {/* Social Login */}
        <div className="space-y-3 mb-8">
          <Button variant="outline" fullWidth icon={<GoogleIcon />}>
            Continue with Google
          </Button>
          <Button variant="outline" fullWidth icon={<FacebookIcon />}>
            Continue with Facebook
          </Button>
          <Button variant="outline" fullWidth icon={<AppleIcon />}>
            Continue with Apple
          </Button>
        </div>

        {/* Separator */}
        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-ink/20"></div>
          </div>
          <span className="relative bg-cream px-4 text-xs font-mono text-ink-light uppercase tracking-wider">
            or {isLogin ? 'sign in' : 'sign up'} with
          </span>
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
             <Input 
              label="Full Name" 
              type="text" 
              name="name"
              required 
            />
          )}
          
          <Input 
            label="Email address" 
            type="email" 
            name="email"
            required 
          />
          
          <div>
            <Input 
              label="Password" 
              type="password" 
              name="password"
              required 
            />
            {isLogin && (
              <div className="flex justify-end mt-2">
                <a href="#" className="text-xs font-bold text-ink-light hover:text-accent-orange underline decoration-1 underline-offset-2">
                  Forgot Password?
                </a>
              </div>
            )}
          </div>

          <Button 
            type="submit" 
            fullWidth 
            disabled={loading}
            className="mt-6"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
          </Button>
        </form>
        
        <div className="mt-8 text-center space-y-4">
          <p className="text-sm text-ink-light">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={toggleMode}
              className="ml-2 font-bold text-accent-orange hover:text-[#e55a2b] underline decoration-1 underline-offset-2"
            >
              {isLogin ? "Sign Up" : "Log In"}
            </button>
          </p>
          
          {!isLogin && (
            <p className="text-xs text-ink-lighter max-w-[280px] mx-auto leading-tight">
              By clicking continue, you agree to our <a href="#" className="underline hover:text-ink">Terms of Service</a> and <a href="#" className="underline hover:text-ink">Privacy Policy</a>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};