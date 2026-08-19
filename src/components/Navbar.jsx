import { useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SITE, NAV_LINKS } from '../data/site';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10" data-purpose="primary-nav">
      <div className="flex-1 hidden md:block"></div>
      <ul className="hidden md:flex items-center gap-8 text-white/85 font-normal text-sm">
        {NAV_LINKS.map((link, i) => (
          <li
            key={link.label}
            className={`cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group/item ${location.pathname === link.href ? 'text-white' : ''}`}
          >
            <span>{link.label}</span>
            {link.hasDropdown && (
              <ChevronRight
                className="w-4 h-4 transition-transform group-hover/item:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ul>
      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-white">{SITE.name}</span>
      </div>
      <div className="flex-1 flex justify-end">
        <button className="btn-hover flex items-center bg-white/95 text-primary rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3 hover:bg-white transition-colors group">
          <div className="bg-primary/10 p-1 md:p-1.5 rounded-full flex items-center justify-center">
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="text-xs md:text-sm font-normal">Book Demo</span>
        </button>
      </div>
    </nav>
  );
}