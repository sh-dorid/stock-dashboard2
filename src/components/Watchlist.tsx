import { StockQuote } from "../services/api";
import { formatCurrency, cn } from "../lib/utils";

interface WatchlistProps {
  items: StockQuote[];
  selectedSymbol: string;
  onSelect: (symbol: string) => void;
}

export function Watchlist({ items, selectedSymbol, onSelect }: WatchlistProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col space-y-4">
        {items.map((item) => {
          const isPositive = item.change >= 0;
          const isSelected = item.symbol === selectedSymbol;
          
          return (
            <div
              key={item.symbol}
              onClick={() => onSelect(item.symbol)}
              className={cn(
                "flex justify-between items-center group cursor-pointer p-2 -mx-2 rounded transition-colors",
                isSelected ? "bg-surface-bright border-l-2 border-primary" : "hover:bg-surface-bright/50 border-l-2 border-transparent"
              )}
            >
              <div>
                <div className="font-bold text-white">{item.symbol.split('.')[0]}</div>
                <div className="text-[10px] text-on-surface-variant uppercase truncate max-w-[120px]">{item.name}</div>
              </div>
              
              <div className="text-right">
                <div className="font-mono text-sm text-white">
                  {formatCurrency(item.price, item.currency).replace('$', '')}
                </div>
                <div className={cn(
                  "text-[10px]",
                  isPositive ? "text-secondary" : "text-error"
                )}>
                  {isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
