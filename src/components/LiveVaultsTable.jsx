import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { VAULTS } from "../data/site";
import { MotionSection } from "../lib/motion";

export default function LiveVaultsTable() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <MotionSection className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 p-6 md:p-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-2">
              Live vaults
            </h2>
            <p className="text-sm text-[#5E6470] opacity-80 leading-relaxed font-normal">
              A snapshot of current Smart Vault performance.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center bg-[rgba(30,50,90,0.8)] text-white rounded-full pl-4 pr-2 py-1.5 gap-2 hover:bg-[rgba(30,50,90,1)] transition-colors self-start sm:self-auto"
          >
            <span className="text-xs md:text-sm font-normal">View all vaults</span>
            <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            </div>
          </motion.button>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr className="text-left text-[11px] md:text-[12px] uppercase tracking-wider text-[rgba(30,50,90,0.5)] font-normal">
                <th className="pb-3 font-normal">Vault</th>
                <th className="pb-3 font-normal">TVL</th>
                <th className="pb-3 font-normal">APY</th>
                <th className="pb-3 font-normal"></th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base text-[rgba(30,50,90,0.9)] font-normal">
              {VAULTS.map((vault, i) => (
                <tr key={i} className="border-t border-[rgba(30,50,90,0.08)]">
                  <td className="py-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[rgba(30,50,90,0.1)] flex items-center justify-center text-[11px] font-normal text-[rgba(30,50,90,0.8)]">
                      {vault.initials}
                    </span>
                    {vault.name}
                  </td>
                  <td className="py-4">{vault.tvl}</td>
                  <td className="py-4 text-[rgba(30,50,90,0.9)]">{vault.apy}</td>
                  <td className="py-4 text-right">
                    <ChevronRight className="w-4 h-4 text-[rgba(30,50,90,0.5)] inline-block" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </MotionSection>
    </div>
  );
}
