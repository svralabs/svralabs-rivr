import { Sparkles, ChevronRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeScaleIn, fadeIn, fadeUpIn, fadeLeftIn } from '../lib/motion';

export default function Hero() {
  return (
    <section className="relative w-full max-w-[1536px] h-screen rounded-[1.5rem] md:rounded-[3rem] overflow-hidden flex flex-col items-center bg-white/10">
      <img
        alt="Dark navy blue fluid abstract background"
        className="absolute inset-0 w-full h-full object-cover object-[65%] lg:object-center z-0"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLcUgwrPVSBMUsRtv0YTbSljDYCxFAY7S7-58aO8o9q_p7lBv13RkcAwyU6gtnPwvmQJnie47gHw2UOXIwuZbNMMZVSakcHT4_61LmRDRMfIF3WaDHpl4YQVqNIwmFXEiToIjlqu5BWks33NpBcY-2mPaeNpGSTxY3k_sHE5el7bjt1ka_y3EBdXixOPhmvqJt2MmWPMGyQmlIZfGa3LMZe3AWbpZVccYmT3Ng5CoPx7ZiQpSazncBsw"
      />
      <div className="absolute inset-0 z-[5]" style={{ background: 'linear-gradient(180deg, var(--hero-overlay) 0%, var(--hero-overlay) 55%, var(--hero-overlay-bottom) 100%)' }} />
      <div className="relative z-10 w-full h-full flex flex-col items-center">
        <Navbar />
        <div className="w-full flex flex-col items-center pt-8 px-6 text-center max-w-4xl" data-purpose="hero-copy">
          <motion.div className="anim-badge flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mx-auto mb-3 w-fit" initial="hidden" animate="visible" variants={fadeUpIn}>
            <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            <span className="text-[14px] font-normal text-white">Fluid Staking</span>
          </motion.div>
          <motion.h1 className="anim-h1 text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-[color:var(--hero-heading)] mb-2 tracking-tight leading-[1.05]" initial="hidden" animate="visible" variants={fadeScaleIn}>
            Fluid Asset Streams
          </motion.h1>
          <motion.p className="anim-p text-sm sm:text-base md:text-lg text-[color:var(--hero-text)] leading-relaxed max-w-xl font-normal" initial="hidden" animate="visible" variants={fadeIn}>
            Access Smart Vaults, stake RIVR, NFTs, transform rigid holdings into liquid cash instantly.
          </motion.p>
        </div>
        <motion.div className="anim-left absolute bottom-28 right-4 left-auto md:left-6 md:right-auto md:bottom-6 lg:bottom-10 lg:left-10 p-3 md:p-4 lg:p-5 rounded-[1.2rem] md:rounded-[1.5rem] lg:rounded-[2.2rem] bg-white/10 backdrop-blur-xl border border-white/15 flex flex-col gap-2 lg:gap-3 min-w-[140px] md:min-w-[150px] lg:min-w-[180px] w-fit" initial="hidden" animate="visible" variants={fadeLeftIn}>
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-normal text-[color:var(--hero-heading)] tracking-tight">5.2K</span>
            <span className="text-[10px] md:text-[12px] font-normal text-[color:var(--hero-text-dim)] uppercase tracking-wider">Active Yielders</span>
          </div>
          <button className="btn-hover flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 hover:bg-white/90 transition-colors self-start group">
            <div className="bg-primary/10 p-1 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            </div>
            <span className="text-[14px] font-normal text-primary">Join Discord</span>
          </button>
        </motion.div>
        <motion.div className="anim-corner absolute bottom-0 right-0 p-3 pt-5 pl-8 sm:p-4 sm:pt-6 sm:pl-10 md:p-6 md:pt-8 md:pl-14 bg-[#f0f0f0] rounded-tl-[1.5rem] sm:rounded-tl-[2rem] md:rounded-tl-[3.5rem] flex items-center gap-3 sm:gap-4 md:gap-6" initial="hidden" animate="visible" variants={fadeUpIn}>
          <div className="absolute -top-[1.5rem] sm:-top-[2rem] md:-top-[3.5rem] right-0 w-[1.5rem] sm:w-[2rem] md:w-[3.5rem] h-[1.5rem] sm:h-[2rem] md:h-[3.5rem] pointer-events-none">
            <svg fill="none" height="100%" viewBox="0 0 56 56" width="100%" xmlns="http://www.w3.org/2000/svg">
              <path d="M56 56V0C56 30.9279 30.9279 56 0 56H56Z" fill="#f0f0f0" />
            </svg>
          </div>
          <div className="absolute bottom-0 -left-[1.5rem] sm:-left-[2rem] md:-left-[3.5rem] w-[1.5rem] sm:w-[2rem] md:w-[3.5rem] h-[1.5rem] sm:h-[2rem] md:h-[3.5rem] pointer-events-none">
            <svg fill="none" height="100%" viewBox="0 0 56 56" width="100%" xmlns="http://www.w3.org/2000/svg">
              <path d="M56 56H0C30.9279 56 56 30.9279 56 0V56Z" fill="#f0f0f0" />
            </svg>
          </div>
          <div className="bg-primary/5 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center border border-primary/10">
            <ArrowUpRight className="text-primary" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] md:text-[20px] font-normal text-primary">Documentation</span>
            <div className="flex items-center gap-1 text-primary/60 cursor-pointer hover:text-primary/80 transition-colors">
              <span className="text-[12px] md:text-[15px] font-normal">Library</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10" data-purpose="primary-nav">
      <div className="flex-1 hidden md:block"></div>
      <ul className="hidden md:flex items-center gap-8 text-white/85 font-normal text-sm">
        <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group/item">
          <span>Ecosystem</span>
        </li>
        <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group/item">
          <span>Economics</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover/item:translate-x-0.5" aria-hidden="true" />
        </li>
        <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group/item">
          <span>Developers</span>
        </li>
        <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group/item">
          <span>Governance</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover/item:translate-x-0.5" aria-hidden="true" />
        </li>
      </ul>
      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-white">RIVR</span>
      </div>
      <div className="flex-1 flex justify-end">
        <button className="btn-hover flex items-center bg-white/95 text-primary rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-white transition-colors group">
          <div className="bg-primary/10 p-1 md:p-1.5 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="text-xs md:text-sm font-normal">Book Demo</span>
        </button>
      </div>
    </nav>
  );
}