import React from 'react';

export function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-20 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img src="/logo.png" alt="Business Exits Logo" className="h-8 sm:h-10 w-auto object-contain" />
        </a>
        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden md:flex items-center gap-6">
            <a href="https://businessexits.com/page-y/" className="text-foreground hover:text-accent text-[15px] font-medium transition-colors">Sell Your Business</a>
            <a href="https://businessexits.com/contact/" className="text-foreground hover:text-accent text-[15px] font-medium transition-colors">Contact</a>
          </nav>
          <a href="https://businessexits.com/page-y/" className="inline-flex items-center justify-center h-10 px-6 font-semibold text-[13px] tracking-wide uppercase text-accent bg-transparent border-[1.5px] border-accent rounded-[5px] hover:bg-accent hover:text-white transition-all duration-200">
            Get Your Free Valuation
          </a>
        </div>
      </div>
    </header>
  );
}
