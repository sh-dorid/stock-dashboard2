import { StockQuote } from "../services/api";
import { formatCurrency, formatNumber } from "../lib/utils";

interface KeyStatsProps {
  quote: StockQuote;
}

export function KeyStats({ quote }: KeyStatsProps) {
  const stats = [
    { label: "Open", value: formatCurrency(quote.open, quote.currency) },
    { label: "High", value: formatCurrency(quote.high, quote.currency) },
    { label: "Low", value: formatCurrency(quote.low, quote.currency) },
    { label: "Vol", value: formatNumber(quote.volume) },
    { label: "P/E Ratio", value: quote.peRatio?.toFixed(2) || "N/A" },
    { label: "Mkt Cap", value: quote.marketCap ? formatNumber(quote.marketCap) : "N/A" },
    { label: "52W High", value: formatCurrency(quote.fiftyTwoWeekHigh, quote.currency) },
    { label: "52W Low", value: formatCurrency(quote.fiftyTwoWeekLow, quote.currency) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">
              {stat.label}
            </span>
            <span className="font-mono text-sm text-white">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
