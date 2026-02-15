import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-zinc-50 via-indigo-50/40 to-zinc-100
        dark:bg-[radial-gradient(1200px_circle_at_15%_0%,rgba(99,102,241,0.16),transparent_60%),radial-gradient(900px_circle_at_85%_10%,rgba(168,85,247,0.12),transparent_55%),linear-gradient(to_bottom,#09090b,#0a0a12)]
      "
    >
      <div
        className={`mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
