export const SITE = {
  brand: "RIVR",
  tagline: "Fluid Asset Streams",
  description: "Fluid asset streams for the on-chain economy. Smart Vaults, staking, and NFT liquidity in one place.",
  navLinks: [
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Economics", href: "#economics" },
    { label: "Developers", href: "#developers" },
    { label: "Governance", href: "#governance" },
  ],
  socialLinks: [
    { label: "X / Twitter", icon: "twitter", href: "#" },
    { label: "GitHub", icon: "github", href: "#" },
    { label: "Telegram", icon: "send", href: "#" },
  ],
  footerLinks: [
    {
      title: "Ecosystem",
      links: [
        { label: "Vaults", href: "#" },
        { label: "Staking", href: "#" },
        { label: "NFT Liquidity", href: "#" },
      ],
    },
    {
      title: "Economics",
      links: [
        { label: "Tokenomics", href: "#" },
        { label: "Treasury", href: "#" },
      ],
    },
    {
      title: "Developers",
      links: [
        { label: "Documentation", href: "#" },
        { label: "API", href: "#" },
      ],
    },
    {
      title: "Governance",
      links: [
        { label: "Proposals", href: "#" },
        { label: "Forum", href: "#" },
      ],
    },
  ],
};

export const HERO = {
  badge: { icon: "sparkles", text: "Fluid Staking" },
  title: "Fluid Asset Streams",
  subtitle: "Access Smart Vaults, stake RIVR, NFTs, transform rigid holdings into liquid cash instantly.",
  bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLcUgwrPVSBMUsRtv0YTbSljDYCxFAY7S7-58aO8o9q_p7lBv13RkcAwyU6gtnPwvmQJnie47gHw2UOXIwuZbNMMZVSakcHT4_61LmRDRMfIF3WaDHpl4YQVqNIwmFXEiToIjlqu5BWks33NpBcY-2mPaeNpGSTxY3k_sHE5el7bjt1ka_y3EBdXixOPhmvqJt2MmWPMGyQmlIZfGa3LMZe3AWbpZVccYmT3Ng5CoPx7ZiQpSazncBsw",
  ctaButton: { icon: "arrow-up-right", text: "Book Demo" },
  statsCard: {
    value: "5.2K",
    label: "Active Yielders",
    button: { icon: "arrow-up-right", text: "Join Discord" },
  },
  docCorner: {
    icon: "arrow-up-right",
    title: "Documentation",
    subtitle: "Library",
  },
};

export const STATS = [
  { value: "$482M", label: "Value Streamed" },
  { value: "5.2K", label: "Active Yielders" },
  { value: "12", label: "Chains Supported" },
  { value: "8.4%", label: "Avg. Vault APY" },
];

export const VAULT_FEATURES = [
  {
    icon: "shuffle",
    title: "Stake & Stream",
    description: "Stake RIVR and let yield stream into your wallet continuously, no manual claiming required.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCZLyVz4AeIyfj3pJjyPsiOiL0hXQECmLiP5GWtfuWtjJaTmIqXUhHqeYJ1dSBh5ibrntFylXOcVzUfkF1e1Shqj3oryeOlJgEK8aoJVTfmoDHAoXHyDunybTH6ppp-bXfiOQ730fpjyoydBdtMv5fiWHxpiWFkTFdHPu0Q8NoMTQrX17nYbxhvuHcvcocQ-kQW8q6Cre9ExF1BwoiJIo49LBwO-PSLqEKfQ8I7Xh9RRkklmOMn2iHuA",
  },
  {
    icon: "image",
    title: "NFT-Backed Liquidity",
    description: "Deposit blue-chip NFTs as collateral and unlock stablecoin liquidity instantly.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpr4LyRbFryQVYk3iYaQz3btQtAyec0wp4Iyw_XXN2lZJRaRQCHdM0XTKMjah9uznhU1RFDirfRZCVxzv4oXI7C2H4TZGIv87bDGpZo208DQpOpC-ouXqbkUUkqoMseCH_t8HkQoQRhsWi0cfQrYTeKgylt2JWx7zX3zNJfB6pYh7pJZz4CXA63fATHEJRMgDtZCxhdaiwT2ea_QDo_XAojvX9cwOg7DJ0ErNcrnaIMwxsbz7WfybWoA",
  },
  {
    icon: "globe",
    title: "Cross-Chain Vaults",
    description: "Route deposits across 12 chains automatically to wherever yield is highest.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt0Davo2XOR3BNf5skFViznWx27xOVViHuW_CTigM7wNVHIPv5HrWTw5gM0Ea27C4IV8ZGB8nHVDs8lMs5RTlbI3fPlNuBrJL9PhLB_0ecWuW8GiJ_EUhw0tB16YfEoKQJ1i3fv0JExQpZAHxHNO8de1-j1wxvLDsMZM6xLenXRFh01MBDajzMM_LPqCxokXyLVf6d_UZt2VxbRgDAbRpIWQ9lYSrp34hA5xSpGAxisoPYYGOknK8rQA",
  },
];

export const STEPS = [
  {
    num: "01",
    icon: "wallet",
    title: "Deposit",
    description: "Connect a wallet and deposit tokens or NFTs into a Smart Vault of your choice.",
  },
  {
    num: "02",
    icon: "zap",
    title: "Stream",
    description: "Yield streams to your wallet in real time, second by second, instead of in delayed batches.",
  },
  {
    num: "03",
    icon: "shield-check",
    title: "Withdraw",
    description: "Withdraw principal and streamed yield any time, with no lockups or exit penalties.",
  },
];

export const VAULTS = [
  { initials: "RV", name: "RIVR Vault", tvl: "$182.4M", apy: "9.8%" },
  { initials: "ST", name: "Stable Stream", tvl: "$96.1M", apy: "5.2%" },
  { initials: "NF", name: "NFT Liquidity Pool", tvl: "$54.7M", apy: "11.4%" },
  { initials: "XC", name: "Cross-Chain Router", tvl: "$148.9M", apy: "7.6%" },
];

export const CTA = {
  badge: { icon: "sparkles", text: "Now live on 12 chains" },
  title: "Put your assets in motion",
  subtitle: "Join 5.2K yielders already streaming value with RIVR Smart Vaults.",
  bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6QVm932pSgYHIVN1uJpAufWpbD9CD9Y-Tf7FwU_I6YqQsX-vEfU71JPbigw-ZIQSJup5togXXeibWlzOnE52t8HLBJFb6mKVg5ef5oIdqFhC4Kopbn_BMhy6KzGeniXiOKvjV8QhypPvxEgFup1oBJwC_HAhF-9ORT7QZxGOAnDQx42MHM06QfrsdtSSWUSDFtSAOxfeaeYHo_900eoK0yJWb18PpI2t-dpLWKCcIb_wDSmSzbhVUPQ",
  button: { icon: "arrow-up-right", text: "Book a demo" },
};
