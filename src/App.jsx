import React, { useEffect } from 'react'
import {
  Sparkles, ArrowUpRight, ChevronRight, Layers, Shuffle, Image as ImageIcon,
  Globe, Wallet, Zap, ShieldCheck, Twitter, Github, Send,
} from 'lucide-react'

const IMG = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLcUgwrPVSBMUsRtv0YTbSljDYCxFAY7S7-58aO8o9q_p7lBv13RkcAwyU6gtnPwvmQJnie47gHw2UOXIwuZbNMMZVSakcHT4_61LmRDRMfIF3WaDHpl4YQVqNIwmFXEiToIjlqu5BWks33NpBcY-2mPaeNpGSTxY3k_sHE5el7bjt1ka_y3EBdXixOPhmvqJt2MmWPMGyQmlIZfGa3LMZe3AWbpZVccYmT3Ng5CoPx7ZiQpSazncBsw',
  fluid: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCZLyVz4AeIyfj3pJjyPsiOiL0hXQECmLiP5GWtfuWtjJaTmIqXUhHqeYJ1dSBh5ibrntFylXOcVzUfkF1e1Shqj3oryeOlJgEK8aoJVTfmoDHAoXHyDunybTH6ppp-bXfiOQ730fpjyoydBdtMv5fiWHxpiWFkTFdHPu0Q8NoMTQrX17nYbxhvuHcvcocQ-kQW8q6Cre9ExF1BwoiJIo49LBwO-PSLqEKfQ8I7Xh9RRkklmOMn2iHuA',
  glass: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpr4LyRbFryQVYk3iYaQz3btQtAyec0wp4Iyw_XXN2lZJRaRQCHdM0XTKMjah9uznhU1RFDirfRZCVxzv4oXI7C2H4TZGIv87bDGpZo208DQpOpC-ouXqbkUUkqoMseCH_t8HkQoQRhsWi0cfQrYTeKgylt2JWx7zX3zNJfB6pYh7pJZz4CXA63fATHEJRMgDtZCxhdaiwT2ea_QDo_XAojvX9cwOg7DJ0ErNcrnaIMwxsbz7WfybWoA',
  geometric: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt0Davo2XOR3BNf5skFViznWx27xOVViHuW_CTigM7wNVHIPv5HrWTw5gM0Ea27C4IV8ZGB8nHVDs8lMs5RTlbI3fPlNuBrJL9PhLB_0ecWuW8GiJ_EUhw0tB16YfEoKQJ1i3fv0JExQpZAHxHNO8de1-j1wxvLDsMZM6xLenXRFh01MBDajzMM_LPqCxokXyLVf6d_UZt2VxbRgDAbRpIWQ9lYSrp34hA5xSpGAxisoPYYGOknK8rQA',
  cta: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6QVm932pSgYHIVN1uJpAufWpbD9CD9Y-Tf7FwU_I6YqQsX-vEfU71JPbigw-ZIQSJup5togXXeibWlzOnE52t8HLBJFb6mKVg5ef5oIdqFhC4Kopbn_BMhy6KzGeniXiOKvjV8QhypPvxEgFup1oBJwC_HAhF-9ORT7QZxGOAnDQx42MHM06QfrsdtSSWUSDFtSAOxfeaeYHo_900eoK0yJWb18PpI2t-dpLWKCcIb_wDSmSzbhVUPQ',
}

const NAV = ['Ecosystem', 'Economics', 'Developers', 'Governance']
const STATS = [
  { value: '$482M', label: 'Value Streamed' },
  { value: '5.2K', label: 'Active Yielders' },
  { value: '12', label: 'Chains Supported' },
  { value: '8.4%', label: 'Avg. Vault APY' },
]
const VAULTS = [
  { abbr: 'RV', name: 'RIVR Vault', tvl: '$182.4M', apy: '9.8%' },
  { abbr: 'ST', name: 'Stable Stream', tvl: '$96.1M', apy: '5.2%' },
  { abbr: 'NF', name: 'NFT Liquidity Pool', tvl: '$54.7M', apy: '11.4%' },
  { abbr: 'XC', name: 'Cross-Chain Router', tvl: '$148.9M', apy: '7.6%' },
]
const FOOTER_COLS = [
  { title: 'Ecosystem', links: ['Vaults', 'Staking', 'NFT Liquidity'] },
  { title: 'Economics', links: ['Tokenomics', 'Treasury'] },
  { title: 'Developers', links: ['Documentation', 'API'] },
  { title: 'Governance', links: ['Proposals', 'Forum'] },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()

  return (
    <div className="bg-[#f0f0f0]">
      <main className="min-h-screen">
        {/* HeroSection */}
        <div className="w-full h-screen flex items-center justify-center p-3 md:p-5">
          <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden flex flex-col items-center bg-white/10">
            <img
              alt="Dark navy blue fluid abstract background"
              className="absolute inset-0 w-full h-full object-cover object-[65%] lg:object-center z-0"
              src={IMG.hero}
            />
            <div
              className="absolute inset-0 z-[5]"
              style={{ background: 'linear-gradient(180deg, var(--hero-overlay) 0%, var(--hero-overlay) 55%, var(--hero-overlay-bottom) 100%)' }}
            />
            <div className="relative z-10 w-full h-full flex flex-col items-center">
              {/* Navigation */}
              <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10">
                <div className="flex-1 hidden md:block" />
                <ul className="hidden md:flex items-center gap-8 text-white/85 font-normal text-sm">
                  {NAV.map((item) => (
                    <li key={item} className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1">
                      <span>{item}</span>
                      {(item === 'Economics' || item === 'Governance') && (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </li>
                  ))}
                </ul>
                <div className="md:hidden">
                  <span className="tracking-tighter text-xl text-white">RIVR</span>
                </div>
                <div className="flex-1 flex justify-end">
                  <button className="btn-hover flex items-center bg-white/95 text-[rgba(30,50,90,0.95)] rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-white transition-colors">
                    <div className="bg-[rgba(30,50,90,0.1)] p-1 md:p-1.5 rounded-full flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-[rgba(30,50,90,0.9)]" />
                    </div>
                    <span className="text-xs md:text-sm font-normal">Book Demo</span>
                  </button>
                </div>
              </nav>
              {/* Hero Text */}
              <div className="w-full flex flex-col items-center pt-8 px-6 text-center max-w-4xl">
                <div className="anim-badge flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mx-auto mb-3 w-fit">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="text-[14px] font-normal text-white">Fluid Staking</span>
                </div>
                <h1 className="anim-h1 text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-[color:var(--hero-heading)] mb-2 tracking-tight leading-[1.05]">
                  Fluid Asset Streams
                </h1>
                <p className="anim-p text-sm sm:text-base md:text-lg text-[color:var(--hero-text)] leading-relaxed max-w-xl font-normal">
                  Access Smart Vaults, stake RIVR, NFTs, transform rigid holdings into liquid cash instantly.
                </p>
              </div>
              {/* Floating Stats Card */}
              <div className="anim-left absolute bottom-28 right-4 left-auto md:left-6 md:right-auto md:bottom-6 lg:bottom-10 lg:left-10 p-3 md:p-4 lg:p-5 rounded-[1.2rem] md:rounded-[1.5rem] lg:rounded-[2.2rem] bg-white/10 backdrop-blur-xl border border-white/15 flex flex-col gap-2 lg:gap-3 min-w-[140px] md:min-w-[150px] lg:min-w-[180px] w-fit">
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-normal text-[color:var(--hero-heading)] tracking-tight">5.2K</span>
                  <span className="text-[10px] md:text-[12px] font-normal text-[color:var(--hero-text-dim)] uppercase tracking-wider">Active Yielders</span>
                </div>
                <button className="btn-hover flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 hover:bg-white/90 transition-colors self-start">
                  <div className="bg-[rgba(30,50,90,0.1)] p-1 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[rgba(30,50,90,0.9)]" />
                  </div>
                  <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">Join Discord</span>
                </button>
              </div>
              {/* Documentation Corner */}
              <div className="anim-corner absolute bottom-0 right-0 p-3 pt-5 pl-8 sm:p-4 sm:pt-6 sm:pl-10 md:p-6 md:pt-8 md:pl-14 bg-[#f0f0f0] rounded-tl-[1.5rem] sm:rounded-tl-[2rem] md:rounded-tl-[3.5rem] flex items-center gap-3 sm:gap-4 md:gap-6">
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
                  <span className="text-[16px] md:text-[20px] font-normal text-[rgba(30,50,90,0.95)]">Documentation</span>
                  <div className="flex items-center gap-1 text-[rgba(30,50,90,0.6)] cursor-pointer hover:text-[rgba(30,50,90,0.8)] transition-colors">
                    <span className="text-[12px] md:text-[15px] font-normal">Library</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* StatisticsBar */}
        <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
          <div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 px-6 sm:px-10 py-8 sm:py-10">
            {STATS.map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <div className="hidden sm:block w-px h-10 bg-[rgba(30,50,90,0.1)]" />}
                <div className="flex flex-col items-center sm:items-start">
                  <span className="text-2xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">{s.value}</span>
                  <span className="text-[11px] md:text-[12px] font-normal text-[rgba(30,50,90,0.6)] uppercase tracking-wider mt-1">{s.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* SmartVaultsSection */}
        <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
          <div className="w-full max-w-[1536px] mx-auto">
            <div className="reveal flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12 px-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/20 mb-4 w-fit">
                <Layers className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
                <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">Smart Vaults</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-3">Every asset, kept in motion</h2>
              <p className="text-sm sm:text-base text-[#5E6470] opacity-80 leading-relaxed font-normal">
                Three ways to turn what you hold into liquidity you can use, without ever selling the underlying position.
              </p>
            </div>
            <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-4">
              {[
                { img: IMG.fluid, alt: 'Fluid blue liquid texture', icon: Shuffle, title: 'Stake & Stream', desc: 'Stake RIVR and let yield stream into your wallet continuously, no manual claiming required.' },
                { img: IMG.glass, alt: 'Translucent glass texture', icon: ImageIcon, title: 'NFT-Backed Liquidity', desc: 'Deposit blue-chip NFTs as collateral and unlock stablecoin liquidity instantly.' },
                { img: IMG.geometric, alt: 'Minimalist geometric shapes', icon: Globe, title: 'Cross-Chain Vaults', desc: 'Route deposits across 12 chains automatically to wherever yield is highest.' },
              ].map((card) => (
                <div key={card.title} className="card-hover rounded-[1.5rem] md:rounded-[2rem] bg-white/40 backdrop-blur-xl border border-white/40 overflow-hidden flex flex-col">
                  <div className="relative h-36 md:h-40 w-full overflow-hidden">
                    <img alt={card.alt} className="absolute inset-0 w-full h-full object-cover" src={card.img} />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col gap-3">
                    <div className="bg-[rgba(30,50,90,0.05)] w-11 h-11 rounded-full flex items-center justify-center border border-[rgba(30,50,90,0.1)]">
                      <card.icon className="w-5 h-5 text-[rgba(30,50,90,0.8)]" />
                    </div>
                    <h3 className="text-lg md:text-xl font-normal text-[rgba(30,50,90,0.95)]">{card.title}</h3>
                    <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HowItWorks */}
        <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
          <div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 p-6 md:p-12">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 md:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-3">How the stream works</h2>
              <p className="text-sm sm:text-base text-[#5E6470] opacity-80 leading-relaxed font-normal">From deposit to withdrawal, in three steps.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
              {[
                { n: '01', icon: Wallet, title: 'Deposit', desc: 'Connect a wallet and deposit tokens or NFTs into a Smart Vault of your choice.' },
                { n: '02', icon: Zap, title: 'Stream', desc: 'Yield streams to your wallet in real time, second by second, instead of in delayed batches.' },
                { n: '03', icon: ShieldCheck, title: 'Withdraw', desc: 'Withdraw principal and streamed yield any time, with no lockups or exit penalties.' },
              ].map((step) => (
                <div key={step.n} className="flex flex-col items-center text-center gap-3">
                  <span className="text-sm font-normal text-[rgba(30,50,90,0.4)] tracking-widest">{step.n}</span>
                  <div className="bg-white/60 w-14 h-14 rounded-full flex items-center justify-center border border-white/40">
                    <step.icon className="w-6 h-6 text-[rgba(30,50,90,0.8)]" />
                  </div>
                  <h3 className="text-lg font-normal text-[rgba(30,50,90,0.95)]">{step.title}</h3>
                  <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal max-w-xs">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LiveVaultsTable */}
        <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
          <div className="reveal w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/40 p-6 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#5E6470] tracking-tight leading-[1.1] mb-2">Live vaults</h2>
                <p className="text-sm text-[#5E6470] opacity-80 leading-relaxed font-normal">A snapshot of current Smart Vault performance.</p>
              </div>
              <button className="btn-hover flex items-center bg-[rgba(30,50,90,0.8)] text-white rounded-full pl-4 pr-2 py-1.5 gap-2 hover:bg-[rgba(30,50,90,1)] transition-colors self-start sm:self-auto">
                <span className="text-xs md:text-sm font-normal">View all vaults</span>
                <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </div>
              </button>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse">
                <thead>
                  <tr className="text-left text-[11px] md:text-[12px] uppercase tracking-wider text-[rgba(30,50,90,0.5)] font-normal">
                    <th className="pb-3 font-normal">Vault</th>
                    <th className="pb-3 font-normal">TVL</th>
                    <th className="pb-3 font-normal">APY</th>
                    <th className="pb-3 font-normal" />
                  </tr>
                </thead>
                <tbody className="text-sm md:text-base text-[rgba(30,50,90,0.9)] font-normal">
                  {VAULTS.map((v) => (
                    <tr key={v.name} className="border-t border-[rgba(30,50,90,0.08)]">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-[rgba(30,50,90,0.1)] flex items-center justify-center text-[11px] font-normal text-[rgba(30,50,90,0.8)]">{v.abbr}</span>
                          {v.name}
                        </div>
                      </td>
                      <td className="py-4">{v.tvl}</td>
                      <td className="py-4 text-[rgba(30,50,90,0.9)]">{v.apy}</td>
                      <td className="py-4 text-right">
                        <ChevronRight className="w-4 h-4 text-[rgba(30,50,90,0.5)] inline-block" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CTABanner */}
        <div className="w-full px-3 md:px-5 pb-3 md:pb-5">
          <div className="reveal relative w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden flex items-center justify-center min-h-[320px] md:min-h-[380px]">
            <img alt="Dark navy abstract gradient background" className="absolute inset-0 w-full h-full object-cover" src={IMG.cta} />
            <div className="absolute inset-0 bg-[rgba(20,30,55,0.55)]" />
            <div className="relative z-10 flex flex-col items-center text-center px-6 py-14 md:py-16 max-w-2xl">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-5 w-fit">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-[14px] font-normal text-white">Now live on 12 chains</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-4">Put your assets in motion</h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal mb-8 max-w-lg">
                Join 5.2K yielders already streaming value with RIVR Smart Vaults.
              </p>
              <button className="btn-hover flex items-center bg-white text-[rgba(30,50,90,0.95)] rounded-full pl-5 pr-2 py-1.5 md:py-2 gap-3 hover:bg-white/90 transition-colors">
                <span className="text-sm font-normal">Book a demo</span>
                <div className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.9)]" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full px-3 md:px-5 pb-6 md:pb-10">
          <div className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 px-6 md:px-10 py-8 md:py-10 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-xs">
                <span className="tracking-tighter text-2xl text-[rgba(30,50,90,0.9)]">RIVR</span>
                <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal">
                  Fluid asset streams for the on-chain economy. Smart Vaults, staking, and NFT liquidity in one place.
                </p>
                <div className="flex items-center gap-3 mt-2">
                  {[
                    { Icon: Twitter, label: 'X / Twitter' },
                    { Icon: Github, label: 'GitHub' },
                    { Icon: Send, label: 'Telegram' },
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      aria-label={label}
                      className="w-9 h-9 rounded-full bg-white/60 border border-white/40 flex items-center justify-center hover:bg-white transition-colors"
                      href="#"
                    >
                      <Icon className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                {FOOTER_COLS.map((col) => (
                  <div key={col.title} className="flex flex-col gap-3">
                    <span className="text-[12px] uppercase tracking-wider text-[rgba(30,50,90,0.5)] font-normal">{col.title}</span>
                    {col.links.map((link) => (
                      <a key={link} className="text-sm text-[rgba(30,50,90,0.8)] hover:opacity-70 transition-opacity font-normal" href="#">
                        {link}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full h-px bg-[rgba(30,50,90,0.1)]" />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[rgba(30,50,90,0.5)] font-normal">© 2026 RIVR. All rights reserved.</span>
              <div className="flex items-center gap-5">
                <a className="text-xs text-[rgba(30,50,90,0.5)] hover:text-[rgba(30,50,90,0.8)] transition-colors font-normal" href="#">Privacy</a>
                <a className="text-xs text-[rgba(30,50,90,0.5)] hover:text-[rgba(30,50,90,0.8)] transition-colors font-normal" href="#">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
