import { motion } from "framer-motion";
import { Wallet, Zap, ShieldCheck } from "lucide-react";
import { STEPS } from "../data/site";
import { MotionSection } from "../lib/motion";

const iconMap = { wallet: Wallet, zap: Zap, "shield-check": ShieldCheck };

export default function HowItWorks() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <MotionSection className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 p-6 md:p-12">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-3">
            How the stream works
          </h2>
          <p className="text-sm sm:text-base text-[#5E6470] opacity-80 leading-relaxed font-normal">
            From deposit to withdrawal, in three steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {STEPS.map((step, i) => {
            const Icon = iconMap[step.icon] || Wallet;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                className="flex flex-col items-center text-center gap-3"
              >
                <span className="text-sm font-normal text-[rgba(30,50,90,0.4)] tracking-widest">{step.num}</span>
                <div className="bg-white/60 w-14 h-14 rounded-full flex items-center justify-center border border-white/40">
                  <Icon className="w-6 h-6 text-[rgba(30,50,90,0.8)]" />
                </div>
                <h3 className="text-lg font-normal text-[rgba(30,50,90,0.95)]">{step.title}</h3>
                <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </MotionSection>
    </div>
  );
}
