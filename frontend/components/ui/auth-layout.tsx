"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export interface AuthLayoutProps {
  children: ReactNode;
}

const backgroundImageByPath: Record<string, string> = {
  "/login": "/images/auth-background.png",
};

/** 登入相關頁面共用的左右分割版面。 */
export function AuthLayout({ children }: AuthLayoutProps) {
  const pathname = usePathname();
  const backgroundImage =
    backgroundImageByPath[pathname] ?? backgroundImageByPath["/login"];

  return (
    <main className="grid min-h-svh w-full grid-cols-[minmax(0,1fr)_48%] overflow-hidden bg-auth-paper text-auth-ink max-[760px]:grid-cols-1 max-[760px]:grid-rows-[minmax(12rem,32svh)_1fr] max-[760px]:overflow-auto">
      <div
        className="min-h-full bg-[#6b5038] bg-cover bg-left bg-no-repeat max-[760px]:min-h-48"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
        aria-hidden="true"
      />
      <section
        className="flex items-center justify-center bg-auth-paper px-[clamp(1.5rem,7vw,7rem)] py-[clamp(2rem,6vw,6rem)] max-[760px]:items-start max-[760px]:px-6 max-[760px]:pt-10 max-[760px]:pb-12"
        aria-label="Authentication"
      >
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
