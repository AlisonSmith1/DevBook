"use client";

import { useState } from "react";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { z } from "zod";
import AuthButton from "@/components/ui/button";
import AuthForm from "@/components/ui/auth-form";
import AuthInput from "@/components/ui/input";

const resetSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "請輸入電子郵件地址")
    .pipe(z.email("請輸入有效的電子郵件地址")),
});

export default function ResetInput() {
  const [submitMessage, setSubmitMessage] = useState("");
  const form = useForm({
    defaultValues: { email: "" },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: resetSchema },
    onSubmit: () => {
      setSubmitMessage("目前尚未連接密碼重設服務，未寄出郵件。");
    },
  });

  return (
    <AuthForm
      title="忘記密碼？"
      description="Return to your journey of Knowledge."
      status={submitMessage}
      onChange={() => setSubmitMessage("")}
      onSubmit={form.handleSubmit}
      footer={{
        href: "/login",
        label: (
          <>
            <span aria-hidden="true">←</span> 返回登入頁面
          </>
        ),
      }}
    >
      <form.Field name="email">
        {(field) => (
          <AuthInput
            field={field}
            id="reset-email"
            type="email"
            label="電子郵件地址"
            placeholder="Email"
            autoComplete="email"
            required
          />
        )}
      </form.Field>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <AuthButton type="submit" isSubmitting={isSubmitting}>
            寄送密碼重設連結 <span aria-hidden="true">→</span>
          </AuthButton>
        )}
      </form.Subscribe>
    </AuthForm>
  );
}
