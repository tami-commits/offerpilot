export default function XiaohongshuJDPage() {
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
          <h1 className="mt-3 text-4xl font-bold">小红书 · 用户运营培训生</h1>
          <p className="mt-4 text-lg text-slate-600">
            系统自动解析岗位职责、核心能力、加分项与潜在门槛，帮助用户快速判断是否值得投递。
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心职责</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 参与用户运营策略执行，支持活动策划与内容分发</li>
              <li>• 跟踪平台用户行为数据，辅助优化增长与留存</li>
              <li>• 协调跨团队资源，推进运营项目落地</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心能力要求</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 对内容平台和用户增长有兴趣</li>
              <li>• 具备沟通协作能力和执行力</li>
              <li>• 具备基础数据分析意识更佳</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">加分项</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 有内容平台相关实习经历</li>
              <li>• 有社群运营、活动运营或用户增长经验</li>
              <li>• 对小红书生态和用户习惯熟悉</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">风险提示</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 岗位节奏快，对执行细节要求较高</li>
              <li>• 需要快速理解平台内容生态</li>
              <li>• 对项目推进和沟通能力要求较高</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-semibold">匹配结论</h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">
            如果你具备内容平台兴趣、运营执行经验和用户视角，这个岗位很适合作为重点投递方向。
          </p>
        </div>
      </div>
    </div>
  );
}