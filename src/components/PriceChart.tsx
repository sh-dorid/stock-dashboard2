import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ChartDataPoint } from '../services/api';
import { formatCurrency } from '../lib/utils';
import { useState } from 'react';

interface PriceChartProps {
  data: ChartDataPoint[];
  isPositive: boolean;
  currency: string;
}

export function PriceChart({ data, isPositive, currency }: PriceChartProps) {
  const [range, setRange] = useState('1M');
  const color = '#3b82f6'; // Match design
  
  const ranges = ['1D', '1W', '1M', '3M', '1Y'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0d0f14] border border-[#22252b] px-3 py-2 rounded text-sm shadow-xl">
          <p className="text-on-surface-variant text-xs mb-1 font-mono">{payload[0].payload.date}</p>
          <p className="font-semibold text-white font-mono">
            {formatCurrency(payload[0].value, currency)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full absolute inset-0">
      {/* Chart */}
      <div className="flex-1 w-full relative px-6 pt-6 pb-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3}/>
                <stop offset="100%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#22252b" vertical={false} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
              minTickGap={30}
              dy={10}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              axisLine={false} 
              tickLine={false} 
              tick={false}
              width={0}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke={color} 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Controls */}
      <div className="p-4 border-t border-[#22252b] flex items-center justify-between mt-4 flex-shrink-0">
        <div className="flex gap-1">
          {ranges.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                range === r 
                  ? 'bg-primary text-white' 
                  : 'bg-transparent text-on-surface-variant hover:bg-[#1a1d23]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="bg-error-container text-error border border-error/20 px-6 py-1.5 rounded-md text-sm font-bold hover:bg-error-container/80 transition-colors">SELL</button>
          <button className="bg-secondary-container text-secondary border border-secondary/20 px-6 py-1.5 rounded-md text-sm font-bold hover:bg-secondary-container/80 transition-colors">BUY</button>
        </div>
      </div>
    </div>
  );
}
