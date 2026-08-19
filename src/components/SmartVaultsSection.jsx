import { motion } from "framer-motion";
import { Layers, Shuffle, Image, Globe } from "lucide-react";
import { VAULT_FEATURES } from "../data/site";
import { MotionSection } from "../lib/motion";

const iconMap = { shuffle: Shuffle, image: Image, globe: Globe };

export default function SmartVaultsSection() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <div className="w-full max-w-[1536px] mx-auto">
        {/* Header */}
        <MotionSection className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12 px-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/20 mb-4 w-fit">
            <Layers className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
            <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">Smart Vaults</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-3">
            Every asset, kept in motion
          </h2>
          <p className="text-sm sm:text-base text-[#5E6470] opacity-80 leading-relaxed font-normal">
            Three ways to turn what you hold into liquidity you can use, without ever selling the underlying position.
          </p>
        </MotionSection>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-4">
          {VAULT_FEATURES.map((card, i) => {
            const Icon = iconMap[card.icon] || Layers;
            return (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="rounded-[1.5rem] md:rounded-[2rem] bg-white/40 backdrop-blur-xl border border-white/40 overflow-hidden flex flex-col"
              >
                <div className="relative h-36 md:h-40 w-full overflow-hidden">
                  <img alt={card.title} className="absolute inset-0 w-full h-full object-cover" src={card.image} />
                </div>
                <div className="p-5 md:p-6 flex flex-col gap-3">
                  <div className="bg-[rgba(30,50,90,0.05)] w-11 h-11 rounded-full flex items-center justify-center border border-[rgba(30,50,90,0.1)]">
                    <Icon className="w-5 h-5 text-[rgba(30,50,90,0.8)]" />
                  </div>
                  <h3 className="text-lg md:text-xl font-normal text-[rgba(30,50,90,0.95)]">{card.title}</h3>
                  <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal">{card.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
