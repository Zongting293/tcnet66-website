export default function HongKongTingChuangWebsite() {
  const nav = [
    { en: "Home", zh: "首页", href: "#home" },
    { en: "Services", zh: "服务", href: "#services" },
    { en: "Solutions", zh: "解决方案", href: "#solutions" },
    { en: "About", zh: "关于我们", href: "#about" },
    { en: "Contact", zh: "联系我们", href: "#contact" },
  ];

  const services = [
    {
      en: "IT Solutions",
      zh: "IT解决方案",
      descEn: "Reliable technology services for business operations, systems, and digital infrastructure.",
      descZh: "为企业运营、系统建设与数字化基础设施提供稳定可靠的技术服务。",
    },
    {
      en: "App Development",
      zh: "应用开发",
      descEn: "Custom mobile and web app development tailored to your business goals.",
      descZh: "根据企业目标定制移动端与网页端应用开发服务。",
    },
    {
      en: "Digital Creation",
      zh: "数字创意",
      descEn: "Creative digital experiences, branded interfaces, and content-led product presentation.",
      descZh: "提供数字化创意体验、品牌化界面设计与内容驱动的产品呈现方案。",
    },
    {
      en: "AI & Automation",
      zh: "AI与自动化",
      descEn: "Workflow automation, AI-enabled support, and business process optimization.",
      descZh: "提供工作流自动化、AI辅助支持与业务流程优化服务。",
    },
  ];

  const solutions = [
    {
      titleEn: "Corporate Website Development",
      titleZh: "企业官网建设",
      textEn: "Professional bilingual websites that strengthen branding, credibility, and lead generation.",
      textZh: "打造专业的中英双语官网，提升品牌形象、公信力与获客能力。",
    },
    {
      titleEn: "Business System Integration",
      titleZh: "企业系统整合",
      textEn: "Connect operations, customer data, and internal workflows with scalable digital tools.",
      textZh: "通过可扩展数字工具整合运营流程、客户数据与内部协作。",
    },
    {
      titleEn: "Mobile App & Platform Products",
      titleZh: "移动应用与平台产品",
      textEn: "Launch apps and digital platforms designed for customer engagement and growth.",
      textZh: "开发面向用户增长与业务拓展的移动应用与数字平台。",
    },
    {
      titleEn: "Creative Tech Branding",
      titleZh: "创意科技品牌呈现",
      textEn: "Present products and services with clean interfaces, strong visuals, and interactive experiences.",
      textZh: "通过简洁界面、视觉设计与互动体验，更好呈现企业产品与服务。",
    },
  ];

  const techStack = ["Web Development", "Mobile Apps", "UI/UX Design", "Cloud Integration", "Automation", "AI Workflows"];

  const projects = [
    {
      name: "Bilingual Corporate Website",
      type: "Website / 官网项目",
      desc: "A modern corporate site built for trust, lead generation, and bilingual communication.",
    },
    {
      name: "Business Operations Dashboard",
      type: "System / 系统项目",
      desc: "An internal digital dashboard for workflow visibility, reporting, and process coordination.",
    },
    {
      name: "Customer-Facing Mobile App",
      type: "App / 应用项目",
      desc: "A scalable app concept for service delivery, user engagement, and digital expansion.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <img
              src="/mnt/data/Screenshot 2026-03-13 at 4.26.29 PM.png"
              alt="Hong Kong Ting Chuang Limited logo"
              className="h-12 w-auto rounded-lg bg-white/90 p-1"
            />
            <div>
              <div className="text-sm font-semibold tracking-wide text-cyan-300">Hong Kong Ting Chuang Limited</div>
              <div className="text-xs text-slate-400">香港霆创有限公司 · tcnet66.com</div>
            </div>
          </div>
          <nav className="hidden gap-6 lg:flex">
            {nav.map((item) => (
              <a key={item.en} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                {item.en} / {item.zh}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">EN / 中文</div>
            <a href="#contact" className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">Get in Touch</a>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_28%),radial-gradient(circle_at_left,rgba(14,165,233,0.14),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-4">
                <img
                  src="/mnt/data/Screenshot 2026-03-13 at 4.26.29 PM.png"
                  alt="Hong Kong Ting Chuang Limited logo"
                  className="h-16 w-auto rounded-xl bg-white/90 p-2 shadow-lg"
                />
                <p className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                  Tech Solutions · Digital Creation · App Development
                </p>
              </div>
              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Build Smarter Digital Business
                <span className="mt-3 block text-cyan-300">打造更智能的数字化业务</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                We provide IT solutions, digital creation, app development, and automation services for modern businesses.
                <br />
                我们为现代企业提供 IT 解决方案、数字创意、应用开发与自动化服务，协助客户实现更高效的数字化增长。
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#services" className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]">
                  Our Services / 服务内容
                </a>
                <a href="#projects" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Case Studies / 项目展示
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {techStack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[24px] border border-cyan-400/20 bg-slate-900/80 p-8">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Company Profile / 公司简介</p>
                  <h2 className="mt-3 text-3xl font-bold">Technology + Creativity</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    From software development to digital presentation, we combine technical execution with creative thinking to help brands and businesses grow.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    从软件开发到数字化展示，我们结合技术执行力与创意表达，帮助品牌与企业拓展线上业务与数字能力。
                  </p>

                  <div className="mt-8 space-y-3 rounded-2xl bg-white/[0.04] p-5 text-sm text-slate-300">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span>Business Nature</span>
                      <span className="font-medium">IT / Internet</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span>Website</span>
                      <span className="font-medium">tcnet66.com</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Language</span>
                      <span className="font-medium">English / 中文</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Services / 服务内容</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What We Do / 我们的服务</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            We design and deliver digital services that support growth, operations, and customer-facing experiences.
            <br />
            我们提供支持企业增长、运营管理与客户体验升级的数字化服务。
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((item) => (
            <div key={item.en} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 shadow-lg transition hover:-translate-y-1 hover:bg-white/[0.05]">
              <div className="mb-5 h-12 w-12 rounded-2xl bg-cyan-400/15" />
              <h3 className="text-2xl font-semibold">{item.en}</h3>
              <p className="mt-1 text-cyan-300">{item.zh}</p>
              <p className="mt-5 text-sm leading-7 text-slate-300">{item.descEn}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.descZh}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Solutions / 解决方案</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Solutions for Modern Companies / 面向现代企业的数字化方案</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {solutions.map((item) => (
              <div key={item.titleEn} className="rounded-[28px] border border-white/10 bg-slate-900/70 p-7">
                <h3 className="text-2xl font-semibold text-white">{item.titleEn}</h3>
                <p className="mt-1 text-cyan-300">{item.titleZh}</p>
                <p className="mt-5 text-sm leading-7 text-slate-300">{item.textEn}</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.textZh}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Portfolio / 项目展示</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Selected Work / 代表项目</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Showcase your past projects here to build trust with clients and demonstrate technical capability.
              <br />
              这里可以展示过往项目案例，提升客户信任感，并体现技术能力与交付经验。
            </p>
          </div>
          <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Add real case studies later
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div key={project.name} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 shadow-lg">
              <div className="mb-5 h-40 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/10" />
              <p className="text-sm text-cyan-300">{project.type}</p>
              <h3 className="mt-2 text-xl font-semibold">{project.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">About / 关于我们</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A Tech Company with Practical Focus</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Hong Kong Ting Chuang Limited focuses on technology-led business services, combining development capability and digital creativity.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-400">
                香港霆创有限公司专注于以技术为核心的企业服务，结合开发能力与数字创意，为客户提供更具实用价值的解决方案。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Company Name</p>
                <p className="mt-2 font-medium text-white">Hong Kong Ting Chuang Limited</p>
                <p className="mt-1 text-sm text-slate-400">香港霆创有限公司</p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Business Type</p>
                <p className="mt-2 font-medium text-white">Technology Services</p>
                <p className="mt-1 text-sm text-slate-400">科技服务</p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Website</p>
                <p className="mt-2 font-medium text-white">https://tcnet66.com</p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Contact</p>
                <p className="mt-2 font-medium text-white">+852 94779506</p>
                <p className="mt-1 text-sm text-slate-400">info@tcnet66.com</p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-5 sm:col-span-2">
                <p className="text-sm text-slate-400">Address / 地址</p>
                <p className="mt-2 font-medium text-white">ROOM A1, 11/F, WINNER BUILDING, 36 MAN YUE STREET, HUNG HOM, HK</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="rounded-[32px] border border-cyan-400/20 bg-cyan-400/10 p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Contact / 联系我们</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Let’s Build Something Digital</h2>
              <p className="mt-5 text-base leading-8 text-slate-200">
                Ready to present your company better online or build your next app? Get in touch with us.
                <br />
                无论您希望打造企业官网、开发应用，或推进数字化项目，欢迎与我们联系。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-950/40 p-5">
                <p className="text-sm text-slate-400">Website</p>
                <p className="mt-2 font-medium text-white">https://tcnet66.com</p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-5">
                <p className="text-sm text-slate-400">Email</p>
                <p className="mt-2 font-medium text-white">info@tcnet66.com</p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-5">
                <p className="text-sm text-slate-400">Phone</p>
                <p className="mt-2 font-medium text-white">+852 94779506</p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-5">
                <p className="text-sm text-slate-400">Language</p>
                <p className="mt-2 font-medium text-white">English / 中文</p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-5 sm:col-span-2">
                <p className="text-sm text-slate-400">Office Address</p>
                <p className="mt-2 font-medium text-white">ROOM A1, 11/F, WINNER BUILDING, 36 MAN YUE STREET, HUNG HOM, HK</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
