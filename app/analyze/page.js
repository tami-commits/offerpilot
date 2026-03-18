"use client";

import { useState } from "react";

export default function AnalyzePage() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnalyze = () => {
    setShowResult(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap gap-3">
          <a
            href="/"
            className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            ← 返回首页
          </a>
          <a
            href="/jobs"
            className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            返回岗位搜索页
          </a>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Resume + JD Analysis
          </p>
          <h1 className="mt-3 text-4xl font-bold">简历与岗位 JD 分析</h1>
          <p className="mt-4 text-lg text-slate-600">
            粘贴你的简历内容和岗位 JD，系统将输出匹配分析、关键词建议和简历优化方向。
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">我的简历</h2>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="把你的简历内容粘贴在这里..."
              className="mt-4 h-72 w-full rounded-2xl border border-slate-300 p-4 text-sm outline-none focus:border-slate-500"
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">岗位 JD</h2>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="把岗位 JD 内容粘贴在这里..."
              className="mt-4 h-72 w-full rounded-2xl border border-slate-300 p-4 text-sm outline-none focus:border-slate-500"
            />
          </div>
        </div>

        <div className="mt-8">
          <button
            onClick={handleAnalyze}
            className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            开始分析
          </button>
        </div>

        {showResult && (
          <div className="mt-10 space-y-6">
            <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
              <h2 className="text-2xl font-semibold">匹配结果</h2>
              <p className="mt-4 text-lg leading-8 text-slate-200">
                综合判断：你的背景与该岗位匹配度较高，尤其在招聘支持、流程推进、沟通协同方面具有明显优势。
              </p>
              <div className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                匹配度 86%
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold">你的优势</h3>
                <ul className="mt-4 space-y-3 text-slate-700">
                  <li>• 有招聘支持或运营相关经历</li>
                  <li>• 具备候选人沟通、流程推进经验</li>
                  <li>• 适应高节奏、多任务协作环境</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold">待补强点</h3>
                <ul className="mt-4 space-y-3 text-slate-700">
                  <li>• 数据分析能力描述不够突出</li>
                  <li>• 对业务理解的表达可以更清晰</li>
                  <li>• 部分经历缺少结果导向表述</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold">建议补强关键词</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-full bg-slate-100 px-4 py-2">招聘流程</span>
                  <span className="rounded-full bg-slate-100 px-4 py-2">跨部门协同</span>
                  <span className="rounded-full bg-slate-100 px-4 py-2">流程推进</span>
                  <span className="rounded-full bg-slate-100 px-4 py-2">候选人体验</span>
                  <span className="rounded-full bg-slate-100 px-4 py-2">执行力</span>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-semibold">简历改写建议</h3>
                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-900">原表述</p>
                    <p className="mt-2 text-slate-700">
                      负责招聘支持相关工作，进行简历筛选和候选人沟通。
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="font-semibold text-slate-900">建议改写</p>
                    <p className="mt-2 text-slate-700">
                      支持招聘全流程推进，独立完成简历筛选、候选人沟通与面试流程跟进，
                      协助提升招聘协同效率与候选人体验。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}