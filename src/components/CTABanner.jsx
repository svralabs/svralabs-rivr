import { Sparkles, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

export default function CTABanner() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <motion.div className="reveal relative w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden flex items-center justify-center min-h-[320px] md:min-h-[380px]" initial="hidden" whileInView="visible" viewport={{ once: true, threshold: 0.15 }} variants={fadeUp}>
        <img
          alt="Dark navy abstract gradient background"
          className="absolute inset-0 w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6QVm932pSgYHIVN1uJpAufWpbD9CD9Y-Tf7FwU_I6YqQsX-vEfU71JPbigw-ZIQSJup5togXXeibWlzOnE52t8HLBJFb6mKVg5ef5oIdqFhC4Kopbn_BMhy6KzGeniXiOKvjV8QhypPvxEgFup1oBJwC_HAhF-9ORT7QZxGOAnDQx42MHM06QfrsdtSSWUSDFtSAOxfeaeYHo_900eoK0yJWb18PpI2t-dpLWKCcIb_wDSmSzbhVUPQ"
        />
        <div className="absolute inset-0 bg-dark-bg"></div>
        <div className="relative z-10 flex flex-col items-center text-center px-6 py-14 md:py-16 max-w-2xl">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-5 w-fit">
            <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            <span className="text-[14px] font-normal text-white">Now live on 12 chains</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-4">Put your assets in motion</h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal mb-8 max-w-lg">Join 5.2K yielders already streaming value with RIVR Smart Vaults.</p>
          <button className="btn-hover flex items-center bg-white text-primary rounded-full pl-5 pr-2 py-1.5 md:py-2 gap-3 hover:bg-white/90 transition-colors">
            <span className="text-sm font-normal">Book a demo</span>
            <div className="bg-primary/10 p-1.5 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-primary" aria-hidden="true" />
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}