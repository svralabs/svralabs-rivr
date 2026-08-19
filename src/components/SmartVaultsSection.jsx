import { Shuffle, Image, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem } from '../lib/motion';

const vaults = [
  {
    icon: Shuffle,
    title: 'Stake & Stream',
    description: 'Stake RIVR and let yield stream into your wallet continuously, no manual claiming required.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCZLyVz4AeIyfj3pJjyPsiOiL0hXQECmLiP5GWtfuWtjJaTmIqXUhHqeYJ1dSBh5ibrntFylXOcVzUfkF1e1Shqj3oryeOlJgEK8aoJVTfmoDHAoXHyDunybTH6ppp-bXfiOQ730fpjyoydBdtMv5fiWHxpiWFkTFdHPu0Q8NoMTQrX17nYbxhvuHcvcocQ-kQW8q6Cre9ExF1BwoiJIo49LBwO-PSLqEKfQ8I7Xh9RRkklmOMn2iHuA',
  },
  {
    icon: Image,
    title: 'NFT-Backed Liquidity',
    description: 'Deposit blue-chip NFTs as collateral and unlock stablecoin liquidity instantly.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpr4LyRbFryQVYk3iYaQz3btQtAyec0wp4Iyw_XXN2lZJRaRQCHdM0XTKMjah9uznhU1RFDirfRZCVxzv4oXI7C2H4TZGIv87bDGpZo208DQpOpC-ouXqbkUUkqoMseCH_t8HkQoQRhsWi0cfQrYTeKgylt2JWx7zX3zNJfB6pYh7pJZz4CXA63fATHEJRMgDtZCxhdaiwT2ea_QDo_XAojvX9cwOg7DJ0ErNcrnaIMwxsbz7WfybWoA',
  },
  {
    icon: Globe,
    title: 'Cross-Chain Vaults',
    description: 'Route deposits across 12 chains automatically to wherever yield is highest.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt0Davo2XOR3BNf5skFViznWx27xOVViHuW_CTigM7wNVHIPv5HrWTw5gM0Ea27C4IV8ZGB8nHVDs8lMs5RTlbI3fPlNuBrJL9PhLB_0ecWuW8GiJ_EUhw0tB16YfEoKQJ1i3fv0JExQpZAHxHNO8de1-j1wxvLDsMZM6xLenXRFh01MBDajzMM_LPqCxokXyLVf6d_UZt2VxbRgDAbRpIWQ9lYSrp34hA5xSpGAxisoPYYGOknK8rQA',
  },
];

export default function SmartVaultsSection() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <div className="w-full max-w-[1536px] mx-auto">
        <motion.div className="reveal flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12 px-4" initial="hidden" whileInView="visible" viewport={{ once: true, threshold: 0.15 }} variants={fadeUp}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/20 mb-4 w-fit">
            <svg className="">

            </svg>
            <svg className="w-4 h-4 text-primary/80" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M3 8h18M3 12h18" />
            </svg>
            <span className="text-[14px] font-normal text-primary/90">Smart Vaults</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-heading tracking-tight leading-[1.1] mb-3">Every asset, kept in motion</h2>
          <p className="text-sm sm:text-base text-heading opacity-80 leading-relaxed font-normal">Three ways to turn what you hold into liquidity you can use, without ever selling the underlying position.</p>
        </motion.div>
        <motion.div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-4" initial="hidden" whileInView="visible" viewport={{ once: true, threshold: 0.15 }} variants={staggerContainer}>
          {vaults.map((vault) => {
            const Icon = vault.icon;
            return (
              <motion.div key={vault.title} className="card-hover rounded-[1.5rem] md:rounded-[2rem] bg-white/40 backdrop-blur-xl border border-white/40 overflow-hidden flex flex-col" variants={staggerItem} whileHover={{ y: -4 }}>
                <div className="relative h-36 md:h-40 w-full overflow-hidden">
                  <img alt={vault.title} className="absolute inset-0 w-full h-full object-cover" src={vault.image} />
                </div>
                <div className="p-5 md:p-6 flex flex-col gap-3">
                  <div className="bg-primary/5 w-11 h-11 rounded-full flex items-center justify-center border border-primary/10">
                    <Icon className="w-5 h-5 text-primary/80" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg md:text-xl font-normal text-primary">{vault.title}</h3>
                  <p className="text-sm text-primary/60 leading-relaxed font-normal">{vault.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}