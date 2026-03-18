export default function MihoyoJDPage() {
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
          <h1 className="mt-3 text-4xl font-bold">米哈游 · 雇主品牌 / 校招运营</h1>
          <p className="mt-4 text-lg text-slate-600">
            系统自动解析岗位职责、核心能力、加分项与潜在门槛，帮助用户快速判断是否值得投递。
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心职责</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 参与校招活动策划、执行与传播</li>
              <li>• 支持雇主品牌内容运营和校园项目落地</li>
              <li>• 协同 HR、业务及外部资源推进项目</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">核心能力要求</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 具备活动策划和项目执行能力</li>
              <li>• 对游戏、内容和年轻人文化有兴趣</li>
              <li>• 沟通表达和创意能力较强</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">加分项</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 有校园活动、雇主品牌或内容运营经历</li>
              <li>• 具备较强审美或内容表达能力</li>
              <li>• 对游戏行业有长期关注</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">风险提示</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 岗位看重项目执行落地能力</li>
              <li>• 对品牌调性理解要求较高</li>
              <li>• 需要兼顾内容创意与流程推进</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-semibold">匹配结论</h2>
          <p className="mt-4 text-lg leading-8 text-slate-200">
            如果你对内容、活动、雇主品牌或校园运营感兴趣，这个岗位会很适合你重点展示创意与执行能力。
          </p>
        </div>
      </div>
    </div>
  );
}