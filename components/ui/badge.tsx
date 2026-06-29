import * as React from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center border border-ni2-gold/50 bg-ni2-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-ni2-gold",
        className
      )}
      {...props}
    />
  );
}
