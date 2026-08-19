import { MotionSection } from "../lib/motion";
import { STATS } from "../data/site";

export default function StatisticsBar() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <MotionSection className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 px-6 sm:px-10 py-8 sm:py-10">
        {STATS.map((stat, i) => (
          <div key={i} className="flex flex-col items-center sm:items-start">
            <span className="text-2xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
              {stat.value}
            </span>
            <span className="text-[11px] md:text-[12px] font-normal text-[rgba(30,50,90,0.6)] uppercase tracking-wider mt-1">
              {stat.label}
            </span>
            {i < STATS.length - 1 && (
              <div className="hidden sm:block w-px h-10 bg-[rgba(30,50,90,0.1)] absolute"></div>
            )}
          </div>
        ))}
      </MotionSection>
    </div>
  );
}
