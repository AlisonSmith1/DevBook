import LandingMenu from "@/components/ui/landing-menu";

export const metadata = { title: "使用指南 | DevBook" };

export default function GuidePage() {
  return (
    <LandingMenu
      title="使用指南"
      description="Every great journey begins with a page."
      items={[
        {
          label: "快速入門",
          details:
            "在首頁選擇「進入個人書房」就能前往登入頁。第一次使用 DevBook，可以在登入頁下方選擇「建立帳號」。",
        },
        {
          label: "功能與工具",
          details:
            "進入個人書房前，請先登入帳號。公開圖書館供讀者瀏覽公開內容，目前尚未開放。",
        },
        {
          label: "常見問題",
          details:
            "需要重設密碼時，請在登入頁選擇「忘記密碼？」，再輸入註冊時使用的電子郵件地址。",
        },
      ]}
      backLink={{ href: "/", label: "返回首頁" }}
    />
  );
}
