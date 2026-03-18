export default function CampusJobHelperPrototype() {
  const painPoints = [
    {
      title: "招聘信息分散",
      desc: "校招岗位分布在公司官网、公众号、招聘平台和社群中，学生需要反复搜索，信息获取效率很低。",
    },
    {
      title: "岗位判断成本高",
      desc: "很多学生看到 JD 后无法快速判断自己是否匹配，也很难识别岗位的核心能力要求和隐藏门槛。",
    },
    {
      title: "简历缺乏针对性",
      desc: "同一份简历被重复投递给不同岗位，无法针对 JD 做定制表达，导致通过率偏低。",
    },
    {
      title: "投递管理混乱",
      desc: "投递记录、笔试安排、面试进度和 follow-up 信息缺乏统一管理，容易漏看和错过机会。",
    },
  ];

  const personas = [
    {
      name: "应届求职型学生",
      tag: "核心用户",
      desc: "缺少系统求职经验，希望快速找到适合自己的校招岗位，并提高投递效率和通过率。",
    },
    {
      name: "转方向求职用户",
      tag: "高需求用户",
      desc: "例如从研究、HR、市场、销售等方向切换岗位，需要更强的岗位匹配和简历改写支持。",
    },
    {
      name: "高频投递用户",
      tag: "效率用户",
      desc: "会同时投递多家公司，需要统一管理申请状态、面试进度和待办事项。",
    },
  ];

  const features = [
    {
      title: "智能找公司",
      desc: "根据行业、城市、企业类型、校招时间和招聘偏好，快速筛出值得关注的目标公司。",
      icon: "🏢",
    },
    {
      title: "岗位精准匹配",
      desc: "结合简历、专业背景、实习经历与目标偏好，对岗位进行匹配度计算并排序推荐。",
      icon: "🎯",
    },
    {
      title: "开放网申追踪",
      desc: "优先展示当前正在招聘、已开放网申、尚未截止且满足用户条件的岗位。",
      icon: "⏰",
    },
    {
      title: "JD 一键解析",
      desc: "自动识别岗位职责、核心能力、加分项、门槛要求与关键词，帮助用户快速判断是否值得投。",
      icon: "📄",
    },
    {
      title: "简历智能改写",
      desc: "围绕目标 JD 优化简历表述，突出更强的关键词覆盖、经历匹配和成果表达。",
      icon: "✍️",
    },
    {
      title: "一键投递工作台",
      desc: "统一管理职位收藏、简历版本、投递状态、笔面试进度和后续提醒。",
      icon: "🚀",
    },
  ];

  const architecture = [
    "用户画像与偏好输入",
    "招聘信息聚合与开放状态识别",
    "岗位筛选与匹配评分引擎",
    "JD 解析与关键词提取",
    "简历优化与版本管理",
    "投递记录与进度追踪",
  ];

  const workflow = [
    {
      step: "01",
      title: "输入求职要求",
      desc: "填写目标岗位、城市、行业、企业类型、薪资偏好、是否接受外派与求职优先级。",
    },
    {
      step: "02",
      title: "导入简历信息",
      desc: "系统识别用户的教育背景、实习经历、项目经历、技能标签与能力关键词。",
    },
    {
      step: "03",
      title: "匹配招聘岗位",
      desc: "自动筛选出正在招聘、开放网申、符合要求的岗位，并按匹配度排序。",
    },
    {
      step: "04",
      title: "解析 JD 并优化简历",
      desc: "提取岗位关键词和要求，生成岗位解读、风险提示与简历优化建议。",
    },
    {
      step: "05",
      title: "一键投递与跟踪",
      desc: "在统一工作台中管理收藏、投递进度、笔试面试提醒与复盘信息。",
    },
  ];

  const jobs = [
    {
      company: "小红书",
      role: "用户运营培训生",
      city: "上海",
      type: "内容平台",
      tag1: "已开放网申",
      tag2: "高匹配",
      match: "92%",
      link: "/jd-analysis/xiaohongshu",
    },
    {
      company: "字节跳动",
      role: "招聘运营 / HRBP",
      city: "北京",
      type: "互联网平台",
      tag1: "招聘中",
      tag2: "可定制简历",
      match: "88%",
      link: "/jd-analysis/bytedance",
    },
    {
      company: "米哈游",
      role: "雇主品牌 / 校招运营",
      city: "上海",
      type: "游戏内容",
      tag1: "目标岗位",
      tag2: "高潜力",
      match: "90%",
      link: "/jd-analysis/mihoyo",
    },
    {
      company: "中粮集团",
      role: "综合管理岗",
      city: "北京",
      type: "央国企",
      tag1: "校招进行中",
      tag2: "稳定发展",
      match: "85%",
      link: "/jd-analysis/cofco",
    },
  ];

  const roadmap = [
    {
      phase: "MVP 1.0",
      title: "岗位聚合 + 条件筛选",
      desc: "先完成最核心的岗位搜索、开放网申识别、条件过滤和推荐排序功能。",
    },
    {
      phase: "MVP 2.0",
      title: "JD 解析 + 匹配评分",
      desc: "加入岗位关键词提取、能力要求解读和岗位匹配度可视化。",
    },
    {
      phase: "MVP 3.0",
      title: "简历改写 + 版本管理",
      desc: "针对不同岗位自动生成简历优化建议，并支持多版本投递管理。",
    },
    {
      phase: "Growth",
      title: "投递自动化 + 提醒体系",
      desc: "逐步扩展到一键网申、投递进度追踪、笔面试提醒和结果分析。",
    },
  ];

  const advantages = [
    "从“找岗位”延伸到“判断是否适合投 + 如何投得更好”",
    "强调开放网申与招聘计划状态，而不只是静态岗位信息",
    "用 AI 做 JD 解析与简历改写，强化差异化亮点",
    "统一投递管理后台，更符合真实求职流程",
  ];

  const business = [
    {
      title: "B2C 会员订阅",
      desc: "为学生提供高级匹配、简历优化次数、投递追踪提醒和专属求职分析功能。",
    },
    {
      title: "B2B 校招服务",
      desc: "面向企业或高校就业中心提供岗位分发、投递管理和人才匹配解决方案。",
    },
    {
      title: "增值服务",
      desc: "如简历精修、求职咨询、面试题库、行业岗位洞察报告等。",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm font-medium">
                完整产品策划案 + 网页展示版
              </div>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight lg:text-6xl">
                OfferPilot
                <span className="mt-3 block text-2xl font-semibold text-slate-600 lg:text-3xl">
                  你的 AI 校招投递助手
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                一个面向校招生的智能求职平台，帮助用户快速寻找符合要求、正在招聘、开放网申的公司与岗位，并完成
                JD 分析、简历优化和投递管理。
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/jobs"
                  className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                >
                  开始查看岗位
                </a>
                <a
                  href="/analyze"
                  className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  简历 + JD 分析
                </a>
                <a
                  href="/resume-optimize"
                  className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  查看简历优化
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
                <a
                  href="/jobs"
                  className="rounded-full bg-slate-100 px-3 py-1 hover:bg-slate-200"
                >
                  岗位搜索
                </a>
                <a
                  href="/jobs"
                  className="rounded-full bg-slate-100 px-3 py-1 hover:bg-slate-200"
                >
                  开放网申追踪
                </a>
                <a
                  href="/analyze"
                  className="rounded-full bg-slate-100 px-3 py-1 hover:bg-slate-200"
                >
                  JD 智能解析
                </a>
                <a
                  href="/analyze"
                  className="rounded-full bg-slate-100 px-3 py-1 hover:bg-slate-200"
                >
                  简历定制优化
                </a>
                <a
                  href="/analyze"
                  className="rounded-full bg-slate-100 px-3 py-1 hover:bg-slate-200"
                >
                  一键投递管理
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">智能匹配控制台</h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">
                  实时推荐
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs text-slate-500">目标岗位</p>
                    <p className="mt-1 font-semibold">运营 / HR / 雇主品牌</p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs text-slate-500">目标城市</p>
                    <p className="mt-1 font-semibold">上海 / 北京</p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs text-slate-500">企业偏好</p>
                    <p className="mt-1 font-semibold">互联网 / 央国企 / 内容平台</p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs text-slate-500">可投岗位</p>
                    <p className="mt-1 font-semibold">26 个</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-semibold">本周推荐岗位</p>
                    <p className="text-xs text-slate-500">按匹配度排序</p>
                  </div>
                  <div className="space-y-3">
                    {jobs.map((job) => (
                      <div
                        key={`${job.company}-${job.role}`}
                        className="rounded-2xl bg-slate-50 p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="font-semibold">
                              {job.company} · {job.role}
                            </p>
                            <p className="mt-1 text-sm text-slate-600">
                              {job.city} · {job.type}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <span className="rounded-full bg-white px-2.5 py-1 text-xs">
                                {job.tag1}
                              </span>
                              <span className="rounded-full bg-white px-2.5 py-1 text-xs">
                                {job.tag2}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-col items-start gap-3 sm:items-end">
                            <div className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold">
                              匹配度 {job.match}
                            </div>
                            <a
                              href={job.link}
                              className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                            >
                              查看详情
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Product Background
          </p>
          <h2 className="mt-3 text-3xl font-bold lg:text-4xl">项目背景与用户痛点</h2>
          <p className="mt-4 text-slate-600">
            校招用户常常面临信息分散、岗位筛选低效、简历缺乏针对性和投递管理混乱等问题。OfferPilot
            希望通过 AI 和结构化流程设计，提升求职效率和岗位匹配质量。
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {painPoints.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Target Users
              </p>
              <h2 className="mt-3 text-3xl font-bold lg:text-4xl">用户画像</h2>
              <div className="mt-6 space-y-4">
                {personas.map((item) => (
                  <div key={item.name} className="rounded-3xl bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      <span className="rounded-full bg-white px-3 py-1 text-xs">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Product Positioning
              </p>
              <h2 className="mt-3 text-3xl font-bold lg:text-4xl">产品定位</h2>
              <div className="mt-6 rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
                <p className="text-lg leading-8 text-slate-200">
                  OfferPilot 是一个帮助校招生“更快找到适合岗位，并更高效完成投递”的 AI
                  求职平台。
                </p>
                <div className="mt-6 space-y-3 text-slate-200">
                  <p>• 聚焦校招求职全流程，而不是单一岗位搜索</p>
                  <p>• 强调招聘计划与开放网申状态识别</p>
                  <p>• 通过 JD 解析与简历优化提升投递命中率</p>
                  <p>• 用统一工作台管理整个申请周期</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Core Features
          </p>
          <h2 className="mt-3 text-3xl font-bold lg:text-4xl">核心功能模块</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-3xl">{item.icon}</div>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Feature Architecture
              </p>
              <h2 className="mt-3 text-3xl font-bold lg:text-4xl">功能架构</h2>
              <div className="mt-6 space-y-4">
                {architecture.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-slate-50 p-4 font-medium text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                User Journey
              </p>
              <h2 className="mt-3 text-3xl font-bold lg:text-4xl">用户流程</h2>
              <div className="mt-6 grid gap-4">
                {workflow.map((item) => (
                  <div key={item.step} className="rounded-3xl bg-slate-50 p-5">
                    <div className="text-sm font-semibold text-slate-500">
                      STEP {item.step}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Roadmap
            </p>
            <h2 className="mt-3 text-3xl font-bold">MVP 版本规划</h2>
            <div className="mt-6 space-y-4">
              {roadmap.map((item) => (
                <div key={item.phase} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-500">{item.phase}</p>
                  <p className="mt-1 font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-300">
              Differentiation
            </p>
            <h2 className="mt-3 text-3xl font-bold">差异化亮点</h2>
            <div className="mt-6 space-y-4 text-slate-200">
              {advantages.map((item) => (
                <div key={item} className="rounded-2xl bg-white/5 p-4">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Business Model
            </p>
            <h2 className="mt-3 text-3xl font-bold lg:text-4xl">商业模式</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {business.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-100 to-white p-8 shadow-sm lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Project Summary
              </p>
              <h2 className="mt-3 text-3xl font-bold lg:text-4xl">
                适合作为校招作品集项目展示
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                这个项目兼具产品策划、用户洞察、功能设计和页面呈现能力，能够很好地展示你对 AI
                应用、求职场景和用户体验设计的理解。
              </p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-md">
              <p className="text-sm text-slate-500">适用投递方向</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
                  产品经理
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
                  运营岗位
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
                  HR 科技
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
                  AI 应用策划
                </span>
              </div>
              <a
                href="/analyze"
                className="mt-6 inline-flex w-full justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              >
                进入简历 + JD 分析功能
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}