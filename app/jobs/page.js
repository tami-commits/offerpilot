export default function JobsPage() {
  const jobs = [
    {
      company: "小红书",
      role: "用户运营培训生",
      city: "上海",
      status: "已开放网申",
      match: "92%",
      link: "/jd-analysis/xiaohongshu",
    },
    {
      company: "字节跳动",
      role: "招聘运营 / HRBP",
      city: "北京",
      status: "招聘中",
      match: "88%",
      link: "/jd-analysis/bytedance",
    },
    {
      company: "米哈游",
      role: "雇主品牌 / 校招运营",
      city: "上海",
      status: "目标岗位",
      match: "90%",
      link: "/jd-analysis/mihoyo",
    },
    {
      company: "中粮集团",
      role: "综合管理岗",
      city: "北京",
      status: "校招进行中",
      match: "85%",
      link: "/jd-analysis/cofco",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            ← 返回首页
          </a>
        </div>

        <div className="mb-10">
          <h1 className="text-4xl font-bold">岗位搜索页</h1>
          <p className="mt-4 text-lg text-slate-600">
            根据用户的求职偏好，筛选符合条件、正在招聘且开放网申的岗位。
          </p>
        </div>

        <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-4">
          <div>
            <p className="text-sm text-slate-500">目标岗位</p>
            <p className="mt-2 font-semibold">运营 / HR / 雇主品牌</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">目标城市</p>
            <p className="mt-2 font-semibold">上海 / 北京</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">企业类型</p>
            <p className="mt-2 font-semibold">互联网 / 央国企 / 内容平台</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">筛选结果</p>
            <p className="mt-2 font-semibold">4 个岗位</p>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          {jobs.map((job) => (
            <div
              key={`${job.company}-${job.role}`}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">
                    {job.company} · {job.role}
                  </h2>
                  <p className="mt-2 text-slate-600">{job.city}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
                      {job.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 md:items-end">
                  <div className="rounded-2xl bg-slate-100 px-4 py-2 font-semibold">
                    匹配度 {job.match}
                  </div>
                  <a
                    href={job.link}
                    className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
                  >
                    查看 JD 分析
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}