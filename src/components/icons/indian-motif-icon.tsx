import { cn } from "@/lib/utils";
import React from "react";

export function IndianMotifIcon({ className }: { className?: string }) {
  return (
    <svg
      width="48"
      height="14"
      viewBox="0 0 48 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-accent", className)}
      aria-hidden="true"
    >
      <path
        d="M24 13C18.4772 13 14 8.52285 14 3C14 1.34315 15.3431 0 17 0C18.6569 0 20 1.34315 20 3C20 5.20914 21.7909 7 24 7C26.2091 7 28 5.20914 28 3C28 1.34315 29.3431 0 31 0C32.6569 0 34 1.34315 34 3C34 8.52285 29.5228 13 24 13Z"
        fill="currentColor"
      />
      <path
        d="M10 7C5.58172 7 2 5.20914 2 3C2 1.34315 3.34315 0 5 0C6.65685 0 8 1.34315 8 3C8 3.55228 7.55228 4 7 4C6.44772 4 6 3.55228 6 3C6 2.44772 5.55228 2 5 2C4.44772 2 4 2.44772 4 3C4 4.10457 6.68629 6 10 6V7Z"
        fill="currentColor"
      />
      <path
        d="M38 7C42.4183 7 46 5.20914 46 3C46 1.34315 44.6569 0 43 0C41.3431 0 40 1.34315 40 3C40 3.55228 40.4477 4 41 4C41.5523 4 42 3.55228 42 3C42 2.44772 42.4477 2 43 2C43.5523 2 44 2.44772 44 3C44 4.10457 41.3137 6 38 6V7Z"
        fill="currentColor"
      />
    </svg>
  );
}
