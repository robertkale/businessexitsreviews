import React, { useEffect, useRef } from 'react';

export function GoogleReviewsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only inject once
    if (!document.querySelector('script[src="https://www.jotform.com/website-widgets/embed/019e4c36620e7ab89fd41ddc79ef2c3ba4cf"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.jotform.com/website-widgets/embed/019e4c36620e7ab89fd41ddc79ef2c3ba4cf';
      script.async = true;
      document.body.appendChild(script);
    }
    
    // Cleanup not strictly necessary as jotform might expect it to stay, but good practice if needed
    return () => {
      // Intentionally not removing to avoid layout shifts on re-renders, 
      // but it could be removed here if desired.
    };
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div 
        ref={containerRef}
        className="w-full bg-white p-6 sm:p-10 rounded-[5px] border border-gray-100 shadow-sm relative overflow-hidden"
      >
        {/* Subtle accent line top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-secondary" />
        
        <div 
          dangerouslySetInnerHTML={{ 
            __html: '<div id="JFWebsiteWidget-019e4c36620e7ab89fd41ddc79ef2c3ba4cf"></div>' 
          }} 
        />
      </div>
    </div>
  );
}
