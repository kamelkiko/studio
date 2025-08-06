import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-headline text-xl font-bold">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <path
          d="M10.151 11.237c.316-.182.69-.278 1.066-.278.435 0 .858.12 1.21.34l.32.183c.316.182.69.278 1.066.278.435 0 .858-.12 1.21.34l.32.183c.316.182.69.278 1.066.278.435 0 .858-.12 1.21.34V7.5a2.5 2.5 0 0 0-2.5-2.5h-11a2.5 2.5 0 0 0-2.5 2.5v7.21l1.597-1.596a2.662 2.662 0 0 1 1.884-.781c.435 0 .858.12 1.21.34l.32.183c.316.182.69.278 1.066.278.435 0 .858-.12 1.21.34l.32.183z"
          fill="currentColor"
        />
      </svg>
      <span className="text-foreground">WhatsUp</span>
    </div>
  );
}
