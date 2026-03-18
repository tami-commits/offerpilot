export default function JDAnalysisPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 lg:px-8">
      <div className="mx-auto max-w-5xl">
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
            JD Analysis
          </p>
          <h1 className="mt-3 text-4xl font-bold">字节跳动 · 招聘运营 / HRBP</h1>
          <p className="mt-4 text-lg text-slate-600">
            系统自动解析岗位职责、核心能力、加分项与潜在门槛，帮助用户快速判断是否值得投递。
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心职责</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 支持招聘全流程推进，包括简历筛选、候选人沟通和面试协调</li>
              <li>• 配合业务团队理解岗位画像与招聘需求</li>
              <li>• 维护招聘数据和流程效率，提升候选人体验</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心能力要求</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 沟通协调能力强</li>
              <li>• 能适应高节奏、多任务环境</li>
              <li>• 具备招聘、运营或业务支持相关经验更佳</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">加分项</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 有互联网平台相关实习经历</li>
              <li>• 熟悉招聘流程或 HRBP 场景</li>
              <li>• 有较强的数据整理与分析意识</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">风险提示</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 岗位节奏快，对执行力要求高</li>
              <li>• 需要较强的多方协同能力</li>
              <li>• 对业务理解和快速学习能力有要求</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-semibold">匹配结论</h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">
            该岗位与“有招聘支持实习经历、具备沟通协调和流程推进能力”的候选人匹配度较高，
            适合作为重点投递岗位。
          </p>

          <a
            href="/resume-optimize"
            className="mt-6 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
          >
            查看简历优化建议
          </a>
        </div>
      </div>
    </div>
  );
}