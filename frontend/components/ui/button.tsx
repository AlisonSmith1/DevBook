import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  loading?: boolean;
  /** 傳入 form.Subscribe 的 isSubmitting 狀態，按鈕就會顯示送出中。 */
  isSubmitting?: boolean;
  children: ReactNode;
}

/** 表單用按鈕，可切換主要或次要樣式。 */
export function AuthButton({
  variant = "primary",
  loading = false,
  isSubmitting = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...buttonProps
}: AuthButtonProps) {
  const isLoading = loading || isSubmitting;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={`auth-button auth-button--${variant} ${className}`.trim()}
    >
      {isLoading && <span className="auth-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

export default AuthButton;
