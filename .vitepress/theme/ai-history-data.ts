export type TimelineTag = 'cn' | 'open' | 'unofficial'

export interface TimelineItem {
  era?: string
  when?: string
  title?: string
  desc?: string
  plain?: string
  tags?: TimelineTag[]
  link?: string
  linkText?: string
}

export const mainTimeline: TimelineItem[] = [
  { era: '奠基期 · 2012–2019' },
  {
    when: '2012',
    title: 'AlexNet：深度学习碾压传统方法',
    desc: 'Hinton 带着学生 Krizhevsky 和 Sutskever 在 ImageNet 比赛中大幅领先，神经网络重新成为主流。'
  },
  {
    when: '2017 · 6月',
    title: 'Transformer 诞生',
    desc: 'Google 发表论文《Attention Is All You Need》，提出 Transformer 架构，后面所有大模型都建在它之上。',
    link: '/1-understand-ai/llm-basics/transformer-intro',
    linkText: 'Transformer入门'
  },
  {
    when: '2018',
    title: 'BERT 与 GPT-1',
    desc: '先在海量文本上预训练，再针对任务微调，这条路线确立。',
    link: '/1-understand-ai/llm-basics/pretraining-finetuning',
    linkText: '预训练与微调'
  },
  {
    when: '2019 · 2月',
    title: 'GPT-2',
    desc: '能写出像样的长文，OpenAI 一度因担心滥用而不敢完整开放。'
  },

  { era: '大模型觉醒 · 2020–2023' },
  {
    when: '2020',
    title: 'GPT-3 横空出世',
    desc: '1750 亿参数。不用专门训练，只要在提示里给几个例子，它就能照着做。'
  },
  {
    when: '2022 · 11月30日',
    title: 'ChatGPT 发布',
    desc: '普通人第一次用上大模型，对话成了入口。'
  },
  {
    when: '2023 · 1月',
    title: 'ChatGPT 月活破亿',
    desc: '用了约两个月，被广泛报道为当时增长最快的消费级应用。提示词工程随之走红。',
    link: '/1-understand-ai/ai-engineering-paradigms/prompt-engineering/README.html',
    linkText: '提示词工程'
  },
  {
    when: '2023',
    title: '百模大战',
    desc: '文心一言（3月）等国产大模型密集登场，国内进入追赶期。',
    tags: ['cn']
  },

  { era: '推理与连接 · 2024' },
  {
    when: '2024 · 3月、6月',
    title: 'Claude 3、Claude 3.5 Sonnet',
    desc: 'Anthropic 的 Claude 系列崛起，写代码和长文档处理成为口碑。'
  },
  {
    when: '2024 · 9月',
    title: 'OpenAI o1：先想再答',
    desc: '推理模型出现，答题前先在内部「想」一长串，复杂问题准确率大幅提高。',
    link: '/1-understand-ai/reasoning-models',
    linkText: '推理模型'
  },
  {
    when: '2024 · 11月',
    title: 'Anthropic 发布 MCP',
    desc: '一个让 AI 连接外部工具和数据的通用接头，2025 年起被各家广泛采用。',
    link: '/4-advanced-topics/mcp',
    linkText: 'MCP'
  },

  { era: 'Agent 元年 · 2025' },
  {
    when: '2025 · 1月',
    title: 'DeepSeek-R1 开源',
    desc: '性能对标 OpenAI o1 的推理模型以开源方式发布，引发全球关注，中国大模型走到世界舞台中央。',
    tags: ['cn', 'open']
  },
  {
    when: '2025 · 2月',
    title: 'Claude Code 预览；「Vibe Coding」一词流行',
    desc: '把 AI 放进终端，让它自己读代码、改代码、跑测试。',
    link: '/2-choose-tools/tools/claude/claude-code-quickstart',
    linkText: 'Claude Code 快速入门'
  },
  {
    when: '2025 · 4月',
    title: 'OpenAI Codex CLI',
    desc: '终端里的编程代理，AI 编程进入「双雄」时代。',
    link: '/2-choose-tools/ai-coding-agents-2026',
    linkText: 'AI 编程 Agent 2026'
  },
  {
    when: '2025 · 年中',
    title: '上下文工程取代提示词工程成为热词',
    desc: '关键不再是把一句话问得漂亮，而是给模型准备好恰当的背景材料。',
    link: '/1-understand-ai/ai-engineering-paradigms/context-engineering/README.html',
    linkText: '上下文工程'
  },
  {
    when: '2025 · 7月',
    title: 'Kimi K2 开源；「Ralph Wiggum」循环',
    desc: '国产开源模型主打 Agent 能力；开发者用一个最简单的 bash 循环让 AI 反复干活，这是后来 Loop 工程的雏形。',
    tags: ['cn', 'open']
  },
  {
    when: '2025 · 10月',
    title: 'Anthropic 推出 Skills，席卷全球',
    desc: '把做事方法写成可复用的技能包，随后成为跨工具的开放标准。',
    link: '/2-choose-tools/agent-skills-guide',
    linkText: 'Agent Skills 元指南'
  },
  {
    when: '2025 · 11月',
    title: 'OpenClaw 的前身诞生',
    desc: '奥地利开发者 Peter Steinberger 的周末项目，最初叫 Warelay，一个跑在聊天软件里的个人助理。'
  },

  { era: '代理之年 · 2026' },
  {
    when: '2026 · 1月',
    title: 'OpenClaw 爆火全球',
    desc: '先后叫过 Clawdbot、Moltbot，1月30日定名 OpenClaw。两个月 GitHub 星标破10万，还催生了让 AI 互相发帖的社交网站 Moltbook。',
    link: '/2-choose-tools/tools/claude/openclaw-guide',
    linkText: 'OpenClaw'
  },
  {
    when: '2026 · 2月',
    title: 'Harness 工程',
    desc: 'Mitchell Hashimoto 首次用这个词，OpenAI 的博客让它出圈：工程师的活变成设计环境、写清意图、搭好反馈回路，让 Agent 可靠地干活。',
    link: '/1-understand-ai/ai-engineering-paradigms/harness-engineering/README.html',
    linkText: 'Harness工程'
  },
  {
    when: '2026 · 3月',
    title: '全民「养龙虾」',
    desc: '3月6日腾讯深圳总部楼下近千人排队装 OpenClaw，字节、阿里、百度、小米等十余家大厂密集推出自家版本。同时安全风险也被反复点名。',
    tags: ['cn']
  },
  {
    when: '2026 · 3月至6月',
    title: 'Loop 工程',
    desc: '3月有人首次提出，6月被 Claude Code 负责人 Boris Cherny、Steinberger、Addy Osmani 推火：别再自己一轮轮写提示词，要设计一个会自动给 Agent 派活的循环。',
    link: '/4-advanced-topics/loop-engineering',
    linkText: 'Loop工程'
  },
  {
    when: '2026 · 春',
    title: 'Hermes Agent：会自我进化的个人代理',
    desc: 'Nous Research 出品，开源。做完任务会把经验总结成 Skill，越用越顺手，常被拿来和 OpenClaw 对比。',
    tags: ['open'],
    link: '/2-choose-tools/tools/hermes/README.html',
    linkText: 'Hermes Agent'
  },
  {
    when: '2026 · 8月',
    title: 'Grok Bot 内测；DeepSeek Harness 开源预览',
    desc: 'Grok Bot 让每个人有一群「有自己电脑、7×24 小时干活」的 AI 队友；DeepSeek 开源了自己的 Agent 框架 Harness。',
    tags: ['cn']
  },
  {
    when: '2026 · 9月',
    title: 'Meta 推出 Muse 个人代理',
    desc: '由 Muse Spark 模型驱动，在专用的安全虚拟机里替你做事，可以在 WhatsApp 里直接对话。'
  },
  {
    when: '2026 · 10月',
    title: 'DS Bot：DeepSeek 上的 Bot 团队',
    desc: '民间开发者 FeiZ 基于 DeepSeek Harness 做的开源插件，非官方：让「主管 Bot」带着写手 Bot、程序员 Bot 在群里协作。',
    tags: ['cn', 'open', 'unofficial']
  },
  {
    when: '2026 · 11月',
    title: 'Bot 团队与编排网关',
    desc: 'Grok Bot 1.0 能进 Slack 和视频会议；Devin Bots、Replit Missions 让「经理」带着一群 Agent 并行干活；微软 Azure AI Gateway、LangSmith Tool Gateway 在 Agent 和工具之间加一道「门禁」。',
    plain: '说人话：从「一个 AI 员工」，变成「一支 AI 团队 + 经理 + 门禁和账本」。'
  },

  { era: '未来' },
  {
    when: '下一页',
    title: '未来是什么？等你我一起创造',
    desc: '时间线还没写完，下一行由你来写。'
  }
]

export const hintonTimeline: TimelineItem[] = [
  {
    when: '1986',
    title: '反向传播论文',
    desc: 'Rumelhart、Hinton、Williams 证明多层神经网络可以被有效训练。'
  },
  {
    when: '2006',
    title: '深度信念网络',
    desc: 'Hinton 等人让「深度」网络重新被认真对待，深度学习由此得名。'
  },
  {
    when: '2012',
    title: 'AlexNet',
    desc: '与学生 Krizhevsky、Sutskever 合作，ImageNet 夺冠，改变了整个行业。'
  },
  {
    when: '2013',
    title: '加入 Google',
    desc: '创办的 DNNresearch 被 Google 收购，他进入 Google 工作。'
  },
  {
    when: '2015',
    title: '学生 Sutskever 共同创立 OpenAI',
    desc: 'GPT 系列背后的核心人物之一，正是他的学生。'
  },
  {
    when: '2018',
    title: '图灵奖',
    desc: '与 Yann LeCun、Yoshua Bengio 因深度学习贡献共同获奖，三人被称为「深度学习三巨头」。'
  },
  {
    when: '2023 · 5月',
    title: '离开 Google，公开警告 AI 风险',
    desc: '他说想自由地谈论 AI 的危险。'
  },
  {
    when: '2024 · 10月',
    title: '诺贝尔物理学奖',
    desc: '与 John Hopfield 因人工神经网络的基础性发现共同获奖。'
  }
]
