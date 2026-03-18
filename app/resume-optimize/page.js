export default function ResumeOptimizePage() {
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
            href="/jd-analysis/bytedance"
            className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            返回 JD 分析页
          </a>
          <a
            href="/analyze"
            className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            去做简历 + JD 分析
          </a>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Resume Optimization
          </p>
          <h1 className="mt-3 text-4xl font-bold">简历优化建议</h1>
          <p className="mt-4 text-lg text-slate-600">
            系统基于岗位 JD 与用户经历，对简历内容进行优化建议输出。
          </p>
        </div>

        <div className="mt-8 grid gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">建议重点突出</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• 招聘流程支持经验，如简历筛选、候选人沟通、流程跟进</li>
              <li>• 与业务方协作的经历，体现跨团队沟通能力</li>
              <li>• 高节奏环境下的执行力与多任务处理能力</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">建议优化表达</h2>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">原表述</p>
                <p className="mt-2 text-slate-700">
                  负责招聘支持相关工作，进行简历筛选和候选人沟通。
                </p>
              </div>
              <div className="rounded-2xl bg-slate-100 p-4">
                <p className="font-semibold text-slate-900">优化后</p>
                <p className="mt-2 text-slate-700">
                  支持招聘全流程推进，独立完成简历筛选、候选人沟通与面试流程跟进，
                  协助提升招聘协同效率与候选人体验。
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">关键词补强建议</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-100 px-4 py-2">招聘流程</span>
              <span className="rounded-full bg-slate-100 px-4 py-2">候选人沟通</span>
              <span className="rounded-full bg-slate-100 px-4 py-2">跨部门协同</span>
              <span className="rounded-full bg-slate-100 px-4 py-2">流程推进</span>
              <span className="rounded-full bg-slate-100 px-4 py-2">执行力</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}