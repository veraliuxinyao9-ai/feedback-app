 "use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type FeedbackItem = {
  id: number;
  name: string;
  email: string;
  content: string;
  created_at: string;
};

export default function AdminPage() {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);

  useEffect(() => {
    async function fetchFeedbackList() {
      const { data, error } = await supabase
        .from("feedback")
        .select("id, name, email, content, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        setFeedbackList([]);
        return;
      }

      setFeedbackList((data ?? []) as FeedbackItem[]);
    }

    fetchFeedbackList();
  }, []);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">管理员反馈列表</h1>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
        >
          返回填写页
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">姓名</th>
              <th className="px-4 py-3 font-medium">邮箱</th>
              <th className="px-4 py-3 font-medium">反馈内容</th>
              <th className="px-4 py-3 font-medium">提交时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {feedbackList.length > 0 ? (
              feedbackList.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="px-4 py-3 text-slate-500">{item.id}</td>
                  <td className="px-4 py-3">{item.name}</td>
                  <td className="px-4 py-3">{item.email}</td>
                  <td className="max-w-md whitespace-pre-wrap px-4 py-3">
                    {item.content}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{item.created_at}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                  暂无反馈数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
