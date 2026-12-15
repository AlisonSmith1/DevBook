import LandingMenu from "@/components/ui/landing-menu";

export const metadata = { title: "歡迎使用 DevBook" };

export default function HomePage() {
  return (
    <LandingMenu
      title="歡迎使用 DevBook"
      description="Your knowledge, one page at a time."
      items={[
        { label: "進入個人書房", href: "/login" },
        { label: "探索公開圖書館", details: "公開圖書館尚未開放。" },
        { label: "使用指南", href: "/guide" },
      ]}
    />
  );
}
