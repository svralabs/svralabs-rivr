import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

const vaults = [
  { ticker: 'RV', name: 'RIVR Vault', tvl: '$182.4M', apy: '9.8%' },
  { ticker: 'ST', name: 'Stable Stream', tvl: '$96.1M', apy: '5.2%' },
  { ticker: 'NF', name: 'NFT Liquidity Pool', tvl: '$54.7M', apy: '11.4%' },
  { ticker: 'XC', name: 'Cross-Chain Router', tvl: '$148.9M', apy: '7.6%' },
];

export default function LiveVaultsTable() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <motion.div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 p-6 md:p-10" initial="hidden" whileInView="visible" viewport={{ once: true, threshold: 0.15 }} variants={fadeUp}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-heading tracking-tight leading-[1.1] mb-2">Live vaults</h2>
            <p className="text-sm text-heading opacity-80 leading-relaxed font-normal">A snapshot of current Smart Vault performance.</p>
          </div>
          <button className="btn-hover flex items-center bg-primary/80 text-white rounded-full pl-4 pr-2 py-1.5 gap-2 hover:bg-primary transition-colors self-start sm:self-auto">
            <span className="text-xs md:text-sm font-normal">View all vaults</span>
            <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </div>
          </button>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse" id="pricing-table">
            <thead>
              <tr className="text-left text-[11px] md:text-[12px] uppercase tracking-wider text-primary/50 font-normal">
                <th className="pb-3 font-normal">Vault</th>
                <th className="pb-3 font-normal">TVL</th>
                <th className="pb-3 font-normal">APY</th>
                <th className="pb-3 font-normal"></th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base text-primary font-normal">
              {vaults.map((vault) => (
                <tr key={vault.ticker} className="border-t border-primary/8">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[11px] font-normal text-primary/80">{vault.ticker}</span>
                      {vault.name}
                    </div>
                  </td>
                  <td className="py-4">{vault.tvl}</td>
                  <td className="py-4 text-primary">{vault.apy}</td>
                  <td className="py-4 text-right">
                    <ChevronRight className="w-4 h-4 text-primary/50 inline-block" aria-hidden="true" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}