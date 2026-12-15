"use client";

import { useState } from "react";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { z } from "zod";
import AuthButton from "@/components/ui/button";
import AuthForm from "@/components/ui/auth-form";
import AuthInput from "@/components/ui/input";

const registerSchema = z
  .object({
    username: z.string().trim().min(1, "請輸入使用者名稱"),
    email: z
      .string()
      .trim()
      .min(1, "請輸入電子郵件地址")
      .pipe(z.email("請輸入有效的電子郵件地址")),
    password: z.string().min(1, "請輸入密碼"),
    confirmPassword: z.string().min(1, "請再次輸入密碼"),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ["confirmPassword"],
    message: "兩次輸入的密碼不一致",
  });

const registerFields = [
  {
    name: "username",
    label: "使用者名稱",
    placeholder: "使用者名稱",
    type: "text",
    autoComplete: "username",
  },
  {
    name: "email",
    label: "電子郵件地址",
    placeholder: "Email",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "密碼",
    placeholder: "密碼",
    type: "password",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "確認密碼",
    placeholder: "確認密碼",
    type: "password",
    autoComplete: "new-password",
  },
] as const;

export default function RegisterInput() {
  const [submitMessage, setSubmitMessage] = useState("");
  const form = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    // 第一次送出才顯示錯誤，之後修改任一欄位就重新檢查兩次密碼。
    validationLogic: revalidateLogic(),
    validators: { onDynamic: registerSchema },
    onSubmit: () => {
      setSubmitMessage("欄位驗證通過。註冊服務尚未連接，帳號尚未建立。");
    },
  });

  return (
    <AuthForm
      title="開啟你的故事"
      description="Every great story begins with a page."
      status={submitMessage}
      onChange={() => setSubmitMessage("")}
      onSubmit={form.handleSubmit}
      footer={{
        prompt: "已有帳號？",
        href: "/login",
        label: "立即登入",
      }}
    >
      {/* 切換頁面時，讓註冊和登入的同名欄位各自對應到正確的標籤。 */}
      {registerFields.map(({ name, ...inputProps }) => (
        <form.Field key={name} name={name}>
          {(field) => (
            <AuthInput
              {...inputProps}
              id={`register-${name}`}
              field={field}
              required
            />
          )}
        </form.Field>
      ))}

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <AuthButton type="submit" isSubmitting={isSubmitting}>
            建立帳號 <span aria-hidden="true">→</span>
          </AuthButton>
        )}
      </form.Subscribe>
    </AuthForm>
  );
}
