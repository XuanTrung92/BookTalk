import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main lang="vi" className="grid min-h-dvh place-items-center bg-[#f1ebe2] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-[#fffcf7] p-6 text-[#26221f] shadow-[0_10px_30px_rgba(47,34,20,0.09)] sm:p-9">
        {children}
      </div>
    </main>
  );
}
