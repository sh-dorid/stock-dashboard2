// Types
export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  open: number;
  high: number;
  low: number;
  volume: number;
  peRatio: number | null;
  marketCap: number | null;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
}

export interface ChartDataPoint {
  date: string;
  price: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  url: string;
  summary: string;
  tags: string[];
}

// Mock Data
const MOCK_QUOTES: Record<string, StockQuote> = {
  "AAPL": {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 189.43,
    change: 1.24,
    changePercent: 0.66,
    currency: "USD",
    open: 188.15,
    high: 189.90,
    low: 187.60,
    volume: 45200000,
    peRatio: 29.45,
    marketCap: 2950000000000,
    fiftyTwoWeekHigh: 198.23,
    fiftyTwoWeekLow: 124.17
  },
  "NVDA": {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    price: 890.50,
    change: 27.64,
    changePercent: 3.20,
    currency: "USD",
    open: 880.12,
    high: 895.00,
    low: 875.50,
    volume: 52100000,
    peRatio: 75.12,
    marketCap: 2200000000000,
    fiftyTwoWeekHigh: 974.00,
    fiftyTwoWeekLow: 262.20
  },
  "005930.KS": {
    symbol: "005930.KS",
    name: "Samsung Electronics",
    price: 74300,
    change: -375,
    changePercent: -0.50,
    currency: "KRW",
    open: 74500,
    high: 75000,
    low: 74000,
    volume: 12500000,
    peRatio: 15.4,
    marketCap: 445000000000000,
    fiftyTwoWeekHigh: 80000,
    fiftyTwoWeekLow: 65000
  },
  "MSFT": {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    price: 420.15,
    change: 3.55,
    changePercent: 0.85,
    currency: "USD",
    open: 418.00,
    high: 421.50,
    low: 417.20,
    volume: 22100000,
    peRatio: 36.8,
    marketCap: 3100000000000,
    fiftyTwoWeekHigh: 430.82,
    fiftyTwoWeekLow: 275.37
  }
};

const MOCK_NEWS: NewsArticle[] = [
  {
    id: "1",
    title: "Federal Reserve Signals Potential Rate Cuts Amid Cooling Inflation Data",
    source: "Bloomberg",
    publishedAt: "2 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600&auto=format&fit=crop",
    url: "#",
    summary: "Markets rally as the latest CPI report suggests inflation is moving closer to the Fed's 2% target, opening the door for policy easing in the coming quarters.",
    tags: ["FED", "MACRO"]
  },
  {
    id: "2",
    title: "Tech Giants Face New Regulatory Scrutiny in European Markets",
    source: "CNBC",
    publishedAt: "4 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    url: "#",
    summary: "The European Commission has announced a comprehensive review of anti-competitive practices among major technology firms.",
    tags: ["TECH", "EU"]
  },
  {
    id: "3",
    title: "NVIDIA Surges on Better-Than-Expected AI Chip Demand",
    source: "Reuters",
    publishedAt: "6 hours ago",
    imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=600&auto=format&fit=crop",
    url: "#",
    summary: "Shares of the semiconductor behemoth hit record highs following a quarterly earnings report that shattered Wall Street estimates.",
    tags: ["NVDA", "AI"]
  }
];

const ALPHA_VANTAGE_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY;
const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

async function fetchYahoo(endpoint: string) {
  const url = `/api/yahoo${endpoint}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Network response was not ok');
  return await response.json();
}

export interface SearchResult {
  symbol: string;
  name: string;
  exchange: string;
}

export async function searchStocks(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return [];
  try {
    const url = `/api/yahoo/v1/finance/search?q=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    if (!response.ok) return [];
    const data = await response.json();
    if (data.quotes && data.quotes.length > 0) {
      return data.quotes
        .filter((q: any) => q.quoteType === 'EQUITY' || q.quoteType === 'ETF')
        .slice(0, 5)
        .map((q: any) => ({
          symbol: q.symbol,
          name: q.shortname || q.longname || q.symbol,
          exchange: q.exchDisp || q.exchange || ''
        }));
    }
  } catch (e) {
    console.error("Search error:", e);
  }
  return [];
}

export async function getStockQuote(symbol: string): Promise<StockQuote> {
  try {
    const contents = await fetchYahoo(`/v8/finance/chart/${symbol}?range=1d&interval=1d`);
    
    if (contents.chart && contents.chart.result && contents.chart.result.length > 0) {
      const meta = contents.chart.result[0].meta;
      const change = meta.regularMarketPrice - meta.chartPreviousClose;
      const changePercent = (change / meta.chartPreviousClose) * 100;

      return {
        symbol: meta.symbol,
        name: meta.shortName || meta.longName || meta.symbol,
        price: meta.regularMarketPrice,
        change: change,
        changePercent: changePercent,
        currency: meta.currency || "USD",
        open: meta.regularMarketPrice, // Chart meta doesn't always provide open, fallback to current price
        high: meta.regularMarketDayHigh || meta.regularMarketPrice,
        low: meta.regularMarketDayLow || meta.regularMarketPrice,
        volume: meta.regularMarketVolume || 0,
        peRatio: null,
        marketCap: null,
        fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh || meta.regularMarketPrice,
        fiftyTwoWeekLow: meta.fiftyTwoWeekLow || meta.regularMarketPrice
      };
    }
  } catch (e) {
    console.error("Yahoo Finance quote error:", e);
  }

  // Fallback to mock data if API limits are reached
  await new Promise(resolve => setTimeout(resolve, 500));
  const quote = MOCK_QUOTES[symbol] || MOCK_QUOTES["AAPL"];
  return quote;
}

export async function getChartData(symbol: string, range: string): Promise<ChartDataPoint[]> {
  try {
    let yRange = '1mo';
    let interval = '1d';
    if (range === '1D') { yRange = '1d'; interval = '5m'; }
    else if (range === '1W') { yRange = '5d'; interval = '15m'; }
    else if (range === '1M') { yRange = '1mo'; interval = '1d'; }
    else if (range === '3M') { yRange = '3mo'; interval = '1d'; }
    else if (range === '1Y') { yRange = '1y'; interval = '1wk'; }
    else if (range === 'ALL' || range === '5Y') { yRange = '5y'; interval = '1mo'; }

    const contents = await fetchYahoo(`/v8/finance/chart/${symbol}?range=${yRange}&interval=${interval}`);

    if (contents.chart && contents.chart.result && contents.chart.result.length > 0) {
      const result = contents.chart.result[0];
      const timestamps = result.timestamp;
      const closePrices = result.indicators.quote[0].close;

      if (timestamps && closePrices) {
         const chartData: ChartDataPoint[] = [];
         for (let i = 0; i < timestamps.length; i++) {
           if (closePrices[i] !== null && closePrices[i] !== undefined) {
             const date = new Date(timestamps[i] * 1000);
             let dateStr = "";
             if (range === '1D' || range === '1W') {
               dateStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
             } else {
               dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
             }
             chartData.push({
               date: dateStr,
               price: closePrices[i]
             });
           }
         }
         if (chartData.length > 0) return chartData;
      }
    }
  } catch (e) {
    console.error("Yahoo Finance chart error:", e);
  }

  // Fallback to mock data
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const quote = MOCK_QUOTES[symbol] || MOCK_QUOTES["AAPL"];
  const basePrice = quote.price;
  
  // Generate fake data leading up to current price
  const data: ChartDataPoint[] = [];
  const days = range === '1D' ? 24 : range === '1W' ? 7 : range === '1M' ? 30 : range === '3M' ? 90 : 365;
  
  let currentPrice = basePrice * 0.8; // Start 20% lower
  
  // Generate timestamps going backwards
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    if (range === '1D') {
      date.setHours(date.getHours() - i);
    } else {
      date.setDate(date.getDate() - i);
    }
    
    // Add some random walk volatility
    const volatility = basePrice * 0.02; 
    currentPrice = currentPrice + (Math.random() - 0.45) * volatility;
    
    data.push({
      date: range === '1D' ? date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : date.toLocaleDateString([], {month: 'short', day: 'numeric'}),
      price: currentPrice
    });
  }
  
  // Ensure last point is exactly current price
  data[data.length - 1].price = basePrice;
  
  return data;
}

export async function getNewsTokens(symbol?: string): Promise<NewsArticle[]> {
  if (NEWS_API_KEY) {
    try {
      const query = symbol || "stocks";
      const res = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=${NEWS_API_KEY}&sortBy=publishedAt&language=en&pageSize=5`);
      const data = await res.json();
      if (data.articles && data.articles.length > 0) {
        return data.articles.map((article: any, index: number) => ({
          id: String(index),
          title: article.title,
          source: article.source?.name || "Unknown",
          publishedAt: new Date(article.publishedAt).toLocaleDateString(),
          imageUrl: article.urlToImage || "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600&auto=format&fit=crop",
          url: article.url,
          summary: article.description || "",
          tags: [symbol || "MARKET"]
        }));
      }
    } catch (e) {
      console.error("NewsAPI Error:", e);
    }
  }

  await new Promise(resolve => setTimeout(resolve, 400));
  return MOCK_NEWS;
}
