import React from 'react';

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="flex flex-col items-start space-y-6">
            <img src="/logo.png" alt="Business Exits Logo" className="h-10 w-auto object-contain" />
            <p className="text-muted-foreground text-sm font-medium">Experts at selling $2M-$60M revenue companies</p>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col space-y-3">
              <a href="https://businessexits.com/page-y/" className="text-foreground hover:text-accent text-sm transition-colors w-fit">Sell Your Business</a>
              <a href="https://businessexits.com/contact/" className="text-foreground hover:text-accent text-sm transition-colors w-fit">Contact</a>
              <a href="/" className="text-accent text-sm transition-colors w-fit font-medium">Reviews</a>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We guide business owners through the most important transaction of their lives. Focused exclusively on companies with $2M to $60M in revenue.
            </p>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Business Exits. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
