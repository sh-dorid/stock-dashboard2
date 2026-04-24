import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Watchlist } from "./components/Watchlist";
import { PriceChart } from "./components/PriceChart";
import { KeyStats } from "./components/KeyStats";
import { NewsFeed } from "./components/NewsFeed";
import { getStockQuote, getChartData, getNewsTokens, StockQuote, ChartDataPoint, NewsArticle } from "./services/api";
import { RefreshCcw } from "lucide-react";
import { formatCurrency, cn } from "./lib/utils";

export default function App() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("AAPL");
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [watchlistQuotes, setWatchlistQuotes] = useState<StockQuote[]>([]);

  const defaultWatchlist = ["AAPL", "NVDA", "MSFT", "005930.KS"];

  useEffect(() => {
    async function initDashboard() {
      setIsLoading(true);
      try {
        const [mainQuote, mainChart, mainNews] = await Promise.all([
          getStockQuote(selectedSymbol),
          getChartData(selectedSymbol, "1M"),
          getNewsTokens(selectedSymbol)
        ]);
        
        setQuote(mainQuote);
        setChartData(mainChart);
        setNews(mainNews);

        // Fetch watchlist quotes
        if (watchlistQuotes.length === 0) {
          const quotes = await Promise.all(defaultWatchlist.map(s => getStockQuote(s)));
          // filter out nulls in case some fail
          setWatchlistQuotes(quotes.filter(q => q !== null));
        }

      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    
    initDashboard();
  }, [selectedSymbol]);

  const handleSelectSymbol = async (symbol: string) => {
    setSelectedSymbol(symbol);
    const exists = watchlistQuotes.some(q => q.symbol === symbol);
    if (!exists) {
      try {
        const newQuote = await getStockQuote(symbol);
        if (newQuote) {
          setWatchlistQuotes(prev => [newQuote, ...prev]);
        }
      } catch (e) {
        console.error("Failed fetching quote for " + symbol, e);
      }
    }
  };

  const isPositive = quote ? quote.change >= 0 : false;

  return (
    <div className="h-screen w-full bg-background text-on-background font-sans flex flex-col overflow-hidden">
      <Header onSelectSymbol={handleSelectSymbol} />
      
      <main className="flex flex-1 min-h-0">
        
        {/* Left Sidebar: Watchlist */}
        <aside className="w-80 border-r border-[#22252b] bg-background flex flex-col flex-shrink-0 overflow-y-auto">
          <div className="p-4 flex justify-between items-center border-b border-[#22252b] sticky top-0 bg-background z-10 flex-shrink-0">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-on-surface-variant">Watchlist</h2>
            <button className="text-primary text-xs">+ Add</button>
          </div>
          <div className="flex-1 p-4">
            <Watchlist 
              items={watchlistQuotes} 
              selectedSymbol={selectedSymbol} 
              onSelect={setSelectedSymbol} 
            />
          </div>
          <div className="mt-auto p-4 bg-surface border-t border-[#22252b] flex-shrink-0">
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              Connected to Finance API
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 flex flex-col bg-surface overflow-y-auto min-w-0">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <RefreshCcw className="animate-spin text-primary w-8 h-8" />
            </div>
          ) : quote ? (
            <div className="flex flex-col h-full min-h-full">
              {/* Asset Header */}
              <div className="p-6 flex justify-between items-end border-b border-[#22252b] flex-shrink-0">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-white tracking-tight">{quote.name}</h1>
                    <span className="px-2 py-0.5 bg-surface-container-high border border-outline-variant text-xs text-on-surface-variant rounded">
                      {quote.symbol.split('.')[0]} : {quote.currency}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-sm mt-1">Financial data and real-time updates.</p>
                </div>
                
                <div className="text-right">
                  <div className="text-4xl font-mono font-bold text-white leading-none">
                    {formatCurrency(quote.price, quote.currency)}
                  </div>
                  <div className={cn(
                    "text-lg font-mono mt-1",
                    isPositive ? "text-secondary" : "text-error"
                  )}>
                    {quote.change > 0 ? '+' : ''}{quote.change.toFixed(2)} ({isPositive ? '+' : ''}{quote.changePercent.toFixed(2)}%)
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="flex-1 relative flex flex-col min-h-[300px]">
                <PriceChart 
                  data={chartData} 
                  isPositive={isPositive} 
                  currency={quote.currency}
                />
              </div>

              {/* Stats */}
              <div className="p-6 border-t border-[#22252b] flex-shrink-0">
                <KeyStats quote={quote} />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-on-surface-variant">
              No data available.
            </div>
          )}
        </section>

        {/* Right Sidebar: News Feed */}
        <aside className="w-80 border-l border-[#22252b] bg-background flex flex-col flex-shrink-0 overflow-y-auto">
          <div className="p-4 border-b border-[#22252b] sticky top-0 bg-background z-10 flex-shrink-0">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-on-surface-variant">Latest Insights</h2>
          </div>
          <div className="flex-1 overflow-hidden p-4">
            <NewsFeed news={news} />
          </div>
        </aside>

      </main>
      
      {/* Footer Bar */}
      <footer className="h-8 bg-surface border-t border-[#22252b] flex items-center px-4 justify-between text-[10px] text-on-surface-variant font-mono flex-shrink-0">
        <div className="flex gap-4">
          <span>MARKET STATUS: <span className="text-secondary">OPEN</span></span>
          <span>DATA LAG: <span className="text-white">0.0ms</span></span>
        </div>
        <div className="flex gap-4">
          <span>API STATUS: OK</span>
          <span>V 1.2.0-STABLE</span>
        </div>
      </footer>
    </div>
  );
}
