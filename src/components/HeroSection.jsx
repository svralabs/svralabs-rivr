import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, ChevronRight } from "lucide-react";
import { HERO } from "../data/site";

export default function HeroSection() {
  return (
    <div className="w-full h-screen flex items-center justify-center p-3 md:p-5">
      <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden flex flex-col items-center bg-white/10">
        {/* Background Media */}
        <img
          alt="Dark navy blue fluid abstract background"
          className="absolute inset-0 w-full h-full object-cover object-[65%] lg:object-center z-0"
          src={HERO.bgImage}
        />
        {/* Legibility Overlay */}
        <div
          className="absolute inset-0 z-[5]"
          style={{
            background:
              "linear-gradient(180deg, var(--hero-overlay) 0%, var(--hero-overlay) 55%, var(--hero-overlay-bottom) 100%)",
          }}
        />
        {/* Foreground Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center">
          {/* Navigation */}
          <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10">
            <div className="flex-1 hidden md:block"></div>
            <ul className="hidden md:flex items-center gap-8 text-white/85 font-normal text-sm">
              <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1">
                <span>Ecosystem</span>
              </li>
              <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1">
                <span>Economics</span>
                <ChevronRight className="w-4 h-4" />
              </li>
              <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1">
                <span>Developers</span>
              </li>
              <li className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1">
                <span>Governance</span>
                <ChevronRight className="w-4 h-4" />
              </li>
            </ul>
            {/* Mobile Logo */}
            <div className="md:hidden">
              <span className="font-normal tracking-tighter text-xl text-white">RIVR</span>
            </div>
            {/* CTA Button */}
            <div className="flex-1 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center bg-white/95 text-[rgba(30,50,90,0.95)] rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-white transition-colors"
              >
                <div className="bg-[rgba(30,50,90,0.1)] p-1 md:p-1.5 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-[rgba(30,50,90,0.9)]" />
                </div>
                <span className="text-xs md:text-sm font-normal">{HERO.ctaButton.text}</span>
              </motion.button>
            </div>
          </nav>

          {/* Hero Text */}
          <div className="w-full flex flex-col items-center pt-8 px-6 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mx-auto mb-3 w-fit"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-[14px] font-normal text-white">{HERO.badge.text}</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-[color:var(--hero-heading)] mb-2 tracking-tight leading-[1.05]"
            >
              {HERO.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg text-[color:var(--hero-text)] leading-relaxed max-w-xl font-normal"
            >
              {HERO.subtitle}
            </motion.p>
          </div>

          {/* Floating Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute bottom-28 right-4 left-auto md:left-6 md:right-auto md:bottom-6 lg:bottom-10 lg:left-10 p-3 md:p-4 lg:p-5 rounded-[1.2rem] md:rounded-[1.5rem] lg:rounded-[2.2rem] bg-white/10 backdrop-blur-xl border border-white/15 flex flex-col gap-2 lg:gap-3 min-w-[140px] md:min-w-[150px] lg:min-w-[180px] w-fit"
          >
            <div className="flex flex-col">
              <span className="text-2xl md:text-3xl font-normal text-[color:var(--hero-heading)] tracking-tight">
                {HERO.statsCard.value}
              </span>
              <span className="text-[10px] md:text-[12px] font-normal text-[color:var(--hero-text-dim)] uppercase tracking-wider">
                {HERO.statsCard.label}
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 hover:bg-white/90 transition-colors self-start"
            >
              <div className="bg-[rgba(30,50,90,0.1)] p-1 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 text-[rgba(30,50,90,0.9)]" />
              </div>
              <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">
                {HERO.statsCard.button.text}
              </span>
            </motion.button>
          </motion.div>

          {/* Documentation Corner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute bottom-0 right-0 p-3 pt-5 pl-8 sm:p-4 sm:pt-6 sm:pl-10 md:p-6 md:pt-8 md:pl-14 bg-[#f0f0f0] rounded-tl-[1.5rem] sm:rounded-tl-[2rem] md:rounded-tl-[3.5rem] flex items-center gap-3 sm:gap-4 md:gap-6"
          >
            {/* Curve masks */}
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
            <div className="bg-[rgba(30,50,90,0.05)] w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center border border-[rgba(30,50,90,0.1)]">
              <ArrowUpRight className="text-[rgba(30,50,90,0.8)]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] md:text-[20px] font-normal text-[rgba(30,50,90,0.95)]">
                {HERO.docCorner.title}
              </span>
              <div className="flex items-center gap-1 text-[rgba(30,50,90,0.6)] cursor-pointer hover:text-[rgba(30,50,90,0.8)] transition-colors">
                <span className="text-[12px] md:text-[15px] font-normal">{HERO.docCorner.subtitle}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
