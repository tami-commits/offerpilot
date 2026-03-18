export default function CofcoJDPage() {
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
          <h1 className="mt-3 text-4xl font-bold">中粮集团 · 综合管理岗</h1>
          <p className="mt-4 text-lg text-slate-600">
            系统自动解析岗位职责、核心能力、加分项与潜在门槛，帮助用户快速判断是否值得投递。
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心职责</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 支持综合事务、行政协调与流程管理工作</li>
              <li>• 协助部门内部信息整理、会议组织与文件流转</li>
              <li>• 参与跨部门沟通与综合支持事项</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心能力要求</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 责任心强，执行稳健</li>
              <li>• 具备较好的文字表达与组织协调能力</li>
              <li>• 做事细致，具备综合事务处理能力</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">加分项</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 有行政、综合管理或组织协调相关经历</li>
              <li>• 具备较好的公文写作基础</li>
              <li>• 对国央企工作风格有理解</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">风险提示</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 岗位更看重稳定性和细致度</li>
              <li>• 对规范意识和执行纪律要求较高</li>
              <li>• 工作内容偏综合支持型</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-semibold">匹配结论</h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">
            如果你偏好稳定发展、组织协调类岗位，并且具备细致稳妥的执行风格，这个岗位很适合作为重点投递方向。
          </p>
        </div>
      </div>
    </div>
  );
}