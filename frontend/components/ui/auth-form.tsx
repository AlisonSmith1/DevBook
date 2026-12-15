import Link from "next/link";
import type { ReactNode } from "react";

interface AuthFormProps {
  title: string;
  description: string;
  children: ReactNode;
  status: string;
  footer: { prompt?: string; href: string; label: ReactNode };
  onSubmit: () => void | Promise<void>;
  onChange?: () => void;
}

/** 登入、註冊和找回密碼共用同一套排版，欄位跟驗證規則留給各頁處理。 */
export default function AuthForm({
  title,
  description,
  children,
  status,
  footer,
  onSubmit,
  onChange,
}: AuthFormProps) {
  return (
    <div className="w-full max-w-md">
      <p className="mb-3 text-center text-[0.68rem] tracking-[0.18em] text-auth-muted uppercase">
        THE KNOWLEDGE SERIES
      </p>
      <h1 className="m-0 text-center text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.2] font-normal text-auth-ink">
        {title}
      </h1>
      <p className="mt-[0.65rem] mb-8 text-center text-[0.9rem] text-auth-muted italic">
        {description}
      </p>

      <form
        className="w-full"
        method="post"
        noValidate
        onChange={onChange}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void onSubmit();
        }}
      >
        {children}
        {status && (
          <p className="mt-3 text-center text-xs text-auth-muted" role="status">
            {status}
          </p>
        )}
      </form>

      <p className="mt-4 text-center text-xs text-auth-muted">
        {footer.prompt && `${footer.prompt} `}
        <Link
          className="text-inherit underline-offset-2 hover:underline"
          href={footer.href}
        >
          {footer.label}
        </Link>
      </p>
    </div>
  );
}
