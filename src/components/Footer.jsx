import { X, ExternalLink, Send } from 'lucide-react';
import { SITE, FOOTER_LINKS, SOCIAL_LINKS, LEGAL_LINKS } from '../data/site';

const SOCIAL_ICONS = {
  twitter: X,
  github: ExternalLink,
  send: Send,
};

export default function Footer() {
  return (
    <footer className="w-full px-3 md:px-5 pb-6 md:pb-10">
      <div className="w-full max-w-[1536px] mx-auto rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/40 px-6 md:px-10 py-8 md:py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xs">
            <span className="font-regular tracking-tighter text-2xl text-primary/90">{SITE.name}</span>
            <p className="text-sm text-primary/60 leading-relaxed font-normal">{SITE.description}</p>
            <div className="flex items-center gap-3 mt-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] || Send;
                return (
                  <a
                    key={social.label}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/60 border border-white/40 flex items-center justify-center hover:bg-white transition-colors"
                    href={social.href}
                  >
                    <Icon className="w-4 h-4 text-primary/80" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category} className="flex flex-col gap-3">
                <span className="text-[12px] uppercase tracking-wider text-primary/50 font-normal">{category}</span>
                {links.map((link) => (
                  <a key={link.label} className="text-sm text-primary/80 hover:opacity-70 transition-opacity font-normal" href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-primary/10"></div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-primary/50 font-normal">© {SITE.year} {SITE.name}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            {LEGAL_LINKS.map((link) => (
              <a key={link.label} className="text-xs text-primary/50 hover:text-primary/80 transition-colors font-normal" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}