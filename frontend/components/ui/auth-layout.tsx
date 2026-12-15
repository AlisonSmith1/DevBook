"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export interface AuthLayoutProps {
  children: ReactNode;
}

const backgroundImageByPath: Record<string, string> = {
  "/login": "/images/auth-background.png",
  "/register": "/images/auth-background02.png",
  "/reset": "/images/auth-background.png",
};

/** 登入相關頁面共用的左右分割版面。 */
export function AuthLayout({ children }: AuthLayoutProps) {
  const pathname = usePathname();
  const backgroundImage =
    backgroundImageByPath[pathname] ?? backgroundImageByPath["/login"];

  return (
    <main className="grid min-h-svh w-full grid-cols-[minmax(0,1fr)_48%] bg-brand-paper text-brand-ink max-tablet:h-svh max-tablet:grid-cols-1 max-tablet:grid-rows-[minmax(12rem,32svh)_1fr] max-tablet:overflow-auto">
      <div
        className="min-h-full bg-brand-wood bg-cover bg-left bg-no-repeat max-tablet:min-h-48"
        style={{ backgroundImage: `url("${backgroundImage}")` }}
        aria-hidden="true"
      />
      {/* 讓整組內容在表單區置中，欄位增加或出現錯誤訊息時也會自動調整。 */}
      <section
        className="flex items-center justify-center bg-brand-paper px-[clamp(1.5rem,7vw,7rem)] py-6 max-tablet:px-6"
        aria-label="Authentication"
      >
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
