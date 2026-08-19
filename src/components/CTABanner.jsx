import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { CTA } from "../data/site";
import { MotionSection } from "../lib/motion";

export default function CTABanner() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <MotionSection className="relative w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden flex items-center justify-center min-h-[320px] md:min-h-[380px]">
        <img
          alt="Dark navy abstract gradient background"
          className="absolute inset-0 w-full h-full object-cover"
          src={CTA.bgImage}
        />
        <div className="absolute inset-0 bg-[rgba(20,30,55,0.55)]"></div>
        <div className="relative z-10 flex flex-col items-center text-center px-6 py-14 md:py-16 max-w-2xl">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-5 w-fit">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-[14px] font-normal text-white">{CTA.badge.text}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-4">
            {CTA.title}
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal mb-8 max-w-lg">
            {CTA.subtitle}
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center bg-white text-[rgba(30,50,90,0.95)] rounded-full pl-5 pr-2 py-1.5 md:py-2 gap-3 hover:bg-white/90 transition-colors"
          >
            <span className="text-sm font-normal">{CTA.button.text}</span>
            <div className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.9)]" />
            </div>
          </motion.button>
        </div>
      </MotionSection>
    </div>
  );
}
