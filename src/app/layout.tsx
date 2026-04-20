import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "用户反馈收集工具",
  description: "收集用户反馈并给管理员查看"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
