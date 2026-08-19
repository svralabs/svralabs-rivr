import { Twitter, Github, Send } from "lucide-react";
import { SITE } from "../data/site";

const iconMap = { twitter: Twitter, github: Github, send: Send };

export default function Footer() {
  return (
    <footer className="w-full px-3 md:px-5 pb-6 md:pb-10">
      <div className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 px-6 md:px-10 py-8 md:py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Brand and Socials */}
          <div className="flex flex-col gap-3 max-w-xs">
            <span className="font-normal tracking-tighter text-2xl text-[rgba(30,50,90,0.9)]">{SITE.brand}</span>
            <p className="text-sm text-[rgba(30,50,90,0.6)] leading-relaxed font-normal">{SITE.description}</p>
            <div className="flex items-center gap-3 mt-2">
              {SITE.socialLinks.map((social, i) => {
                const Icon = iconMap[social.icon] || Twitter;
                return (
                  <a
                    key={i}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/60 border border-white/40 flex items-center justify-center hover:bg-white transition-colors"
                    href={social.href}
                  >
                    <Icon className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
                  </a>
                );
              })}
            </div>
          </div>
          {/* Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {SITE.footerLinks.map((col, i) => (
              <div key={i} className="flex flex-col gap-3">
                <span className="text-[12px] uppercase tracking-wider text-[rgba(30,50,90,0.5)] font-normal">
                  {col.title}
                </span>
                {col.links.map((link, j) => (
                  <a
                    key={j}
                    className="text-sm text-[rgba(30,50,90,0.8)] hover:opacity-70 transition-opacity font-normal"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-[rgba(30,50,90,0.1)]"></div>
        {/* Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[rgba(30,50,90,0.5)] font-normal">
            © 2026 {SITE.brand}. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <a className="text-xs text-[rgba(30,50,90,0.5)] hover:text-[rgba(30,50,90,0.8)] transition-colors font-normal" href="#">
              Privacy
            </a>
            <a className="text-xs text-[rgba(30,50,90,0.5)] hover:text-[rgba(30,50,90,0.8)] transition-colors font-normal" href="#">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
