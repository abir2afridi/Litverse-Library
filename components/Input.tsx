import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  type?: string;
}

export const Input: React.FC<InputProps> = ({ label, type = 'text', className = '', ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      <div className="relative group">
        <input
          type={inputType}
          placeholder=" "
          className="peer w-full bg-transparent border border-ink/40 px-4 py-3.5 text-ink outline-none focus:border-ink transition-colors placeholder-transparent"
          {...props}
        />
        <label className="absolute left-4 top-3.5 text-ink-lighter text-sm transition-all 
          peer-focus:-top-2.5 peer-focus:left-3 peer-focus:bg-cream-light peer-focus:px-1 peer-focus:text-xs peer-focus:text-accent-orange
          peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:bg-cream-light peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:text-xs
          pointer-events-none">
          {label}
        </label>
        
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-lighter hover:text-ink"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};
