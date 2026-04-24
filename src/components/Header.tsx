import { Search } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { searchStocks, SearchResult } from "../services/api";

interface HeaderProps {
  onSelectSymbol?: (symbol: string) => void;
}

export function Header({ onSelectSymbol }: HeaderProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (query.trim().length > 0) {
        const data = await searchStocks(query);
        setResults(data);
        setShowDropdown(true);
      } else {
        setResults([]);
        setShowDropdown(false);
      }
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSelect = (symbol: string) => {
    if (onSelectSymbol) {
      onSelectSymbol(symbol);
    }
    setShowDropdown(false);
    setQuery("");
  };

  return (
    <header className="h-16 border-b border-[#22252b] bg-[#0d0f14] flex items-center px-6 justify-between flex-shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-white">S</div>
          <span className="text-xl font-bold tracking-tight text-white italic">STOCK<span className="text-primary">VIEW</span></span>
        </div>
        <div className="hidden md:flex items-center gap-4 ml-8 text-xs font-mono">
          <div className="flex items-center gap-1.5"><span className="text-on-surface-variant">S&P 500</span> <span className="text-secondary">5,137.08 (+0.80%)</span></div>
          <div className="flex items-center gap-1.5"><span className="text-on-surface-variant">NASDAQ</span> <span className="text-secondary">16,274.94 (+1.14%)</span></div>
          <div className="flex items-center gap-1.5"><span className="text-on-surface-variant">KOSPI</span> <span className="text-error">2,642.36 (-0.37%)</span></div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 relative" ref={dropdownRef}>
        <div className="relative hidden md:block">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => { if (results.length > 0) setShowDropdown(true); }}
            placeholder="Search ticker or name..." 
            className="bg-surface-container-high border border-outline-variant rounded-md px-4 py-1.5 text-sm w-64 focus:outline-none focus:border-primary text-white"
          />
          <span className="absolute right-3 top-2 text-on-surface-variant text-[10px]">⌘K</span>
        </div>

        {showDropdown && results.length > 0 && (
          <div className="absolute top-12 right-12 w-80 bg-[#15171c] border border-[#2d3139] rounded-lg shadow-2xl overflow-hidden z-50">
            {results.map(r => (
              <div 
                key={r.symbol}
                className="px-4 py-3 hover:bg-[#1a1d23] cursor-pointer border-b border-[#2d3139] last:border-0"
                onClick={() => handleSelect(r.symbol)}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white text-sm">{r.symbol}</span>
                  <span className="text-[10px] text-on-surface-variant uppercase px-2 py-0.5 border border-[#2d3139] rounded bg-[#1a1d23]">{r.exchange}</span>
                </div>
                <div className="text-xs text-on-surface-variant truncate">{r.name}</div>
              </div>
            ))}
          </div>
        )}

        <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
        </div>
      </div>
    </header>
  );
}
