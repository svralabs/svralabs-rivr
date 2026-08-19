import { Wallet, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem } from '../lib/motion';

const steps = [
  {
    number: '01',
    icon: Wallet,
    title: 'Deposit',
    description: 'Connect a wallet and deposit tokens or NFTs into a Smart Vault of your choice.',
  },
  {
    number: '02',
    icon: Zap,
    title: 'Stream',
    description: 'Yield streams to your wallet in real time, second by second, instead of in delayed batches.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Withdraw',
    description: 'Withdraw principal and streamed yield any time, with no lockups or exit penalties.',
  },
];

export default function HowItWorks() {
  return (
    <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
      <motion.div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 p-6 md:p-12" initial="hidden" whileInView="visible" viewport={{ once: true, threshold: 0.15 }} variants={fadeUp}>
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-heading tracking-tight leading-[1.1] mb-3">How the stream works</h2>
          <p className="text-sm sm:text-base text-heading opacity-80 leading-relaxed font-normal">From deposit to withdrawal, in three steps.</p>
        </div>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6" variants={staggerContainer}>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.number} className="flex flex-col items-center text-center gap-3" variants={staggerItem}>
                <span className="text-sm font-normal text-primary/40 tracking-widest">{step.number}</span>
                <div className="bg-white/60 w-14 h-14 rounded-full flex items-center justify-center border border-white/40">
                  <Icon className="w-6 h-6 text-primary/80" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-normal text-primary">{step.title}</h3>
                <p className="text-sm text-primary/60 leading-relaxed font-normal max-w-xs">{step.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}