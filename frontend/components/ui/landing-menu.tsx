"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import AuthButton from "./button";

type MenuLink = { label: string; href: string };
type MenuInfo = { label: string; details: string };

interface LandingMenuProps {
  title: string;
  description: string;
  items: (MenuLink | MenuInfo)[];
  backLink?: MenuLink;
}

/** 短說明直接在原頁打開，關閉後可以接著操作選單。 */
function InfoButton({
  item,
  variant,
}: {
  item: MenuInfo;
  variant: "primary" | "secondary";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <AuthButton
        className="landing-action"
        variant={variant}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {item.label}
      </AuthButton>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[min(24rem,90vw)] border border-brand-border bg-brand-paper p-7 text-brand-ink shadow-lg backdrop:bg-brand-ink/35"
      >
        <h2 id={titleId} className="text-2xl font-medium">
          {item.label}
        </h2>
        <p className="my-5 text-base leading-relaxed text-balance text-brand-label">
          {item.details}
        </p>
        <form method="dialog">
          <AuthButton type="submit" variant="secondary">
            關閉
          </AuthButton>
        </form>
      </dialog>
    </>
  );
}

/** 首頁和指南只要提供文案和選項，第一個選項會套用主按鈕樣式。 */
export default function LandingMenu({
  title,
  description,
  items,
  backLink,
}: LandingMenuProps) {
  return (
    <section className="landing-menu">
      <p lang="en" className="font-series text-[0.625em] text-brand-gold">
        THE KNOWLEDGE SERIES
      </p>
      <h1 className="landing-title">{title}</h1>
      <p
        lang="en"
        className="mt-[1em] font-tagline text-[0.85em] text-brand-label italic"
      >
        {description}
      </p>
      <nav aria-label={title} className="landing-actions">
        {items.map((item, index) => {
          const variant = index === 0 ? "primary" : "secondary";
          return "href" in item ? (
            <Link
              key={item.label}
              href={item.href}
              className={`auth-button auth-button--${variant} landing-action`}
            >
              {item.label}
            </Link>
          ) : (
            <InfoButton key={item.label} item={item} variant={variant} />
          );
        })}
      </nav>
      {backLink && (
        <Link
          href={backLink.href}
          className="brand-link mt-[1em] text-[0.8em] text-brand-label underline-offset-4 max-tablet:py-1"
        >
          ← {backLink.label}
        </Link>
      )}
    </section>
  );
}
