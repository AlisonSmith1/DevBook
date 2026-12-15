import Image from "next/image";
import type { ReactNode } from "react";

/** 兩欄各自置中，左邊選單多一行時，右邊的書封也會留在原位。 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-svh grid-cols-2 place-items-center bg-brand-paper py-6 text-brand-ink max-tablet:grid-cols-1 max-tablet:content-center max-tablet:gap-6 max-tablet:py-3">
      {children}
      <Image
        src="/images/Book.svg"
        alt="DevBook 深綠色燙金書封"
        width={523}
        height={658}
        loading="eager"
        unoptimized
        className="landing-book max-tablet:row-start-1"
      />
    </main>
  );
}
