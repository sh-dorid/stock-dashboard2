import { NewsArticle } from "../services/api";

interface NewsFeedProps {
  news: NewsArticle[];
}

export function NewsFeed({ news }: NewsFeedProps) {
  if (!news.length) return null;

  return (
    <div className="flex flex-col space-y-6">
      {news.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="space-y-1.5 block group"
        >
          <div className="text-[10px] font-mono text-primary uppercase">
            {item.source} • {item.publishedAt}
          </div>
          <h3 className="text-sm font-semibold leading-snug text-white group-hover:text-primary transition-colors">
            {item.title}
          </h3>
        </a>
      ))}

      {/* Mock Daily Sentiment to match design */}
      <div className="p-4 border border-[#22252b] bg-[#15171c]/30 mt-6 rounded-lg">
        <div className="text-[10px] uppercase text-on-surface-variant mb-2 font-semibold tracking-widest">Daily Sentiment</div>
        <div className="w-full h-1.5 bg-[#2d3139] rounded-full overflow-hidden flex">
          <div className="h-full bg-secondary" style={{ width: '65%' }}></div>
          <div className="h-full bg-error" style={{ width: '35%' }}></div>
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-mono">
          <span className="text-secondary">BULLISH 65%</span>
          <span className="text-error">BEARISH 35%</span>
        </div>
      </div>
    </div>
  );
}
