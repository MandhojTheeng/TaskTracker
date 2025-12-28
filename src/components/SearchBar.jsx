import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange }) {
  // Note: I changed searchTerm/setSearchTerm to value/onChange 
  // to match how you called it in your App.js header.
  const [localTerm, setLocalTerm] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(localTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [localTerm, onChange]);

  return (
    <div className="relative w-full group">
      {/* Search Icon */}
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <svg 
          className="w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          strokeWidth={2.5}
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
          />
        </svg>
      </div>

      <input
        type="text"
        placeholder="Find a task..."
        value={localTerm}
        onChange={(e) => setLocalTerm(e.target.value)}
        className={`
          w-full bg-slate-100/80 border-none rounded-xl py-2.5 pl-11 pr-4 
          text-[14px] font-normal text-slate-900 placeholder-slate-400
          transition-all duration-200
          focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none
          hover:bg-slate-200/50
        `}
      />
    </div>
  );
}