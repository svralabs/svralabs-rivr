export default function StatisticsBar() {
  const stats = [
    { value: '$482M', label: 'Value Streamed' },
    { value: '5.2K', label: 'Active Yielders' },
    { value: '12', label: 'Chains Supported' },
    { value: '8.4%', label: 'Avg. Vault APY' },
  ];

  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 px-6 sm:px-10 py-8 sm:py-10">
        {stats.map((stat, i) => (
          <React.Fragment key={stat.label}>
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-2xl md:text-4xl font-normal text-primary tracking-tight">{stat.value}</span>
              <span className="text-[11px] md:text-[12px] font-normal text-primary/60 uppercase tracking-wider mt-1">{stat.label}</span>
            </div>
            {i < stats.length - 1 && <div className="hidden sm:block w-px h-10 bg-primary/10" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

import React from 'react';