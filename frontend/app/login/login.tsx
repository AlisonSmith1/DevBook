"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import AuthButton from "@/components/ui/button";
import AuthForm from "@/components/ui/auth-form";
import AuthInput from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().trim().email("請輸入有效的 Email"),
  password: z.string().min(1, "請輸入密碼"),
});

export default function LoginInput() {
  const [submitMessage, setSubmitMessage] = useState("");
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async () => {
      setSubmitMessage("欄位驗證通過，目前尚未連接登入服務。");
    },
  });

  return (
    <AuthForm
      title="歡迎回來"
      description="Continue your journey of knowledge."
      status={submitMessage}
      onChange={() => setSubmitMessage("")}
      onSubmit={form.handleSubmit}
      footer={{
        prompt: "尚未註冊 DevBook？",
        href: "/register",
        label: "建立帳號",
      }}
    >
      <form.Field name="email">
        {(field) => (
          <AuthInput
            field={field}
            id="email"
            name={field.name}
            type="email"
            label="電子郵件地址"
            placeholder="Email"
            autoComplete="email"
            required
          />
        )}
      </form.Field>

      <form.Field name="password">
        {(field) => (
          <AuthInput
            field={field}
            id="password"
            name={field.name}
            type="password"
            label="密碼"
            placeholder="密碼"
            autoComplete="current-password"
            required
          />
        )}
      </form.Field>

      <div className="mt-1 mb-5 flex items-center justify-between text-xs text-auth-muted">
        <label
          className="inline-flex items-center gap-[0.45rem]"
          htmlFor="remember-me"
        >
          <input
            id="remember-me"
            name="rememberMe"
            type="checkbox"
            className="accent-auth-ink"
          />
          保持登入
        </label>
        <Link
          className="text-inherit underline-offset-2 hover:underline"
          href="/reset"
        >
          忘記密碼？
        </Link>
      </div>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <AuthButton type="submit" isSubmitting={isSubmitting}>
            登入
          </AuthButton>
        )}
      </form.Subscribe>
    </AuthForm>
  );
}
