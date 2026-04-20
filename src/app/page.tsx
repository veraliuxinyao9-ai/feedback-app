"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Notice = {
  type: "success" | "error";
  text: string;
} | null;

export default function HomePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("feedback").insert({
        name,
        email,
        content
      });

      if (error) {
        setNotice({ type: "error", text: "提交失败，请稍后再试" });
        return;
      }

      setName("");
      setEmail("");
      setContent("");
      setNotice({ type: "success", text: "反馈已提交，感谢你的建议！" });
    } catch {
      setNotice({ type: "error", text: "网络异常，请稍后再试" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">用户反馈收集工具</h1>
            <p className="mt-1 text-sm text-slate-500">填写信息后会保存到数据库</p>
          </div>
          <Link
            href="/admin"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
          >
            管理员查看列表
          </Link>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-1">
            <span className="text-sm font-medium">姓名</span>
            <input
              name="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
              placeholder="请输入姓名"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">邮箱</span>
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
              placeholder="请输入邮箱"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium">反馈内容</span>
            <textarea
              name="content"
              required
              rows={5}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-blue-500 focus:ring"
              placeholder="请输入你的反馈"
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "提交中..." : "提交反馈"}
          </button>
        </form>

        {notice ? (
          <p
            className={`mt-4 rounded-lg px-3 py-2 text-sm ${
              notice.type === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {notice.text}
          </p>
        ) : null}
      </section>
    </main>
  );
}
