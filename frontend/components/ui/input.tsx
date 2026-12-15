import type { InputHTMLAttributes, ReactNode } from "react";
import type { AnyFieldApi } from "@tanstack/react-form";

export interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  /** 接上 TanStack Form 欄位後，Zod 驗證錯誤會自動顯示。 */
  field?: AnyFieldApi;
}

/** 登入或註冊表單用的標籤輸入框。 */
export function AuthInput({
  id,
  label,
  error,
  hint,
  field,
  className = "",
  required,
  ...inputProps
}: AuthInputProps) {
  const fieldError = field?.state.meta.errors
    .map((fieldError) => {
      if (typeof fieldError === "string") return fieldError;
      if (fieldError && typeof fieldError === "object" && "message" in fieldError) {
        return String(fieldError.message);
      }
      return String(fieldError);
    })
    .filter(Boolean)[0];
  const displayedError = error ?? fieldError;
  const inputId = id ?? inputProps.name ?? field?.name;
  const messageId = inputId ? `${inputId}-message` : undefined;

  return (
    <div className={`auth-field${displayedError ? " auth-field--invalid" : ""}`}>
      <label className="auth-field__label" htmlFor={inputId}>
        {label}
        {required && (
          <span className="auth-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        {...inputProps}
        name={inputProps.name ?? field?.name}
        value={field ? (field.state.value as string | number | readonly string[]) : inputProps.value}
        onChange={(event) => {
          inputProps.onChange?.(event);
          field?.handleChange(event.currentTarget.value);
        }}
        onBlur={(event) => {
          inputProps.onBlur?.(event);
          field?.handleBlur();
        }}
        id={inputId}
        required={required}
        className={`auth-field__input ${className}`.trim()}
        aria-invalid={displayedError ? true : inputProps["aria-invalid"]}
        aria-describedby={
          displayedError || hint ? messageId : inputProps["aria-describedby"]
        }
      />
      {(displayedError || hint) && (
        <p
          className="auth-field__message"
          id={messageId}
          role={displayedError ? "alert" : undefined}
        >
          {displayedError || hint}
        </p>
      )}
    </div>
  );
}

export default AuthInput;
