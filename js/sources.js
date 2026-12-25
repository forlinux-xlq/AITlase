/* ==========================================================================
   AI 探索站 · 信息源目录数据
   --------------------------------------------------------------------------
   与 docs/行业观察-信息源目录与编辑自检清单.md 第一部分保持一致。
   筛选自 awesome-ai-news-sources-zh（CC0），按「四层信源 + 选题雷达」组织。
   等级口径：A 官方/论文/仓库一手事实；B 独立评测与权威媒体；
             C 快讯/编译/聚合线索；D 个人观点与热度榜。
   ========================================================================== */

const SOURCES_META = {
  version: 'v1.0',
  updated: '2026-12-25',
  basis: '《AI探索站_行业观察栏目运营与建设方案》第 4.1、4.5、11.1 节',
  credit: '信源筛选自 awesome-ai-news-sources-zh（CC0，203 个一手源）'
};

const SOURCE_GRADES = [
  { grade: 'A', name: '一手事实', type: '官方公告 / 文档 / 论文 / 仓库',
    can: '可直接作为「发布事实」的唯一依据；性能、价格、功能的最终口径',
    cannot: '不能把路线图、宣传口径当成已上线事实' },
  { grade: 'B', name: '交叉验证', type: '独立评测 / 权威技术媒体 / 一手实践',
    can: '交叉验证、补充背景与测试条件',
    cannot: '不能代替 A 级作发布事实的唯一依据' },
  { grade: 'C', name: '发现线索', type: '中文快讯 / 编译 / 聚合日报 / 社区热榜',
    can: '发现选题、找线索',
    cannot: '不能直接作为事实结论；必须回 A 级核实' },
  { grade: 'D', name: '观察情绪', type: '个人观点 / 论坛讨论 / Star 与热度榜',
    can: '观察情绪与趋势',
    cannot: '不能当作模型能力、可靠性或商业价值的证明' }
];

const SOURCE_RULES = [
  '新增来源须登记「名称 / 类型 / URL / 语言 / 更新频率 / 用途 / 最近核验日期」。',
  '每季度复查一次，确认链接是否失效、等级是否需要调整。',
  '单篇行业观察的 sources 至少 2 条，优先含 1 条 A 级（原始发布本身足以证明的例外）。',
  '引用 Star 数、下载量或榜单排名时，必须同时查项目文档、许可证、维护状态与真实反馈。',
  '涉及备案、合规、个人隐私、企业数据出境的结论，必须至少引用一条国内官方政策原文。',
  '聚合站与 Newsletter 只用于「知道发生了什么」，文章里的每个事实都要回一手源确认。'
];

const SOURCE_GROUPS = [
  {
    "id": "official",
    "no": "01",
    "title": "AI 企业官方信息",
    "en": "OFFICIAL",
    "grade": "A",
    "desc": "模型厂商与产品团队的公告、更新日志和官方文档。涉及价格、版本、功能与可用地区的结论，必须回这一层取数。",
    "note": "对应本站已有教程与观察主题：本地部署、Agent、内容创作、工具选型、开源模型。写「价格 / 版本 / 可用地区」类结论时，必须回这一层取数并记 verified。",
    "items": [
      {
        "id": "official-1",
        "name": "OpenAI News",
        "url": "https://openai.com/news/",
        "lang": "英",
        "freq": "几天一更",
        "use": "ChatGPT、GPT 系列发布第一手出处",
        "grade": "A"
      },
      {
        "id": "official-2",
        "name": "OpenAI 官方更新日志",
        "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
        "lang": "英",
        "freq": "每周",
        "use": "产品功能迭代的官方发布说明",
        "grade": "A"
      },
      {
        "id": "official-3",
        "name": "Anthropic News",
        "url": "https://www.anthropic.com/news",
        "lang": "英",
        "freq": "每周",
        "use": "Claude 模型与安全研究公告",
        "grade": "A"
      },
      {
        "id": "official-4",
        "name": "Claude Code 官方文档",
        "url": "https://code.claude.com/docs/en/overview",
        "lang": "英",
        "freq": "每周",
        "use": "终端 AI 编程代理的工程化与工作流指南",
        "grade": "A"
      },
      {
        "id": "official-5",
        "name": "Google DeepMind Blog",
        "url": "https://deepmind.google/discover/blog/",
        "lang": "英",
        "freq": "每周",
        "use": "Gemini、AlphaFold 等前沿研究原文",
        "grade": "A"
      },
      {
        "id": "official-6",
        "name": "Google AI Blog (The Keyword)",
        "url": "https://blog.google/technology/ai/",
        "lang": "英",
        "freq": "几天一更",
        "use": "Google 全线 AI 产品更新",
        "grade": "A"
      },
      {
        "id": "official-7",
        "name": "Mistral AI News",
        "url": "https://mistral.ai/news",
        "lang": "英",
        "freq": "每月数篇",
        "use": "欧洲头部模型厂发布页",
        "grade": "A"
      },
      {
        "id": "official-8",
        "name": "NVIDIA Blog",
        "url": "https://blogs.nvidia.com/",
        "lang": "英",
        "freq": "每天",
        "use": "算力、芯片与生态合作一手消息",
        "grade": "A"
      },
      {
        "id": "official-9",
        "name": "Hugging Face Blog",
        "url": "https://huggingface.co/blog",
        "lang": "英",
        "freq": "几天一更",
        "use": "开源模型、数据集与教程",
        "grade": "A"
      },
      {
        "id": "official-10",
        "name": "Kimi 研究博客",
        "url": "https://www.kimi.com/blog/",
        "lang": "中/英",
        "freq": "每月数篇",
        "use": "月之暗面 Kimi 系列官方技术博客",
        "grade": "A"
      },
      {
        "id": "official-11",
        "name": "智谱 BigModel 公告",
        "url": "https://bigmodel.cn/dev/howuse/model",
        "lang": "中",
        "freq": "每月",
        "use": "GLM 系列模型更新",
        "grade": "A"
      },
      {
        "id": "official-12",
        "name": "MiniMax 新闻",
        "url": "https://www.minimax.io/news",
        "lang": "中/英",
        "freq": "每月",
        "use": "MiniMax 模型与海螺产品发布",
        "grade": "A"
      },
      {
        "id": "official-13",
        "name": "腾讯混元 / TokenHub 动态",
        "url": "https://cloud.tencent.com/document/product/1823/130675",
        "lang": "中",
        "freq": "每周",
        "use": "混元系列模型上新与版本演进",
        "grade": "A"
      },
      {
        "id": "official-14",
        "name": "快手可灵 Kling AI 更新日志",
        "url": "https://kling.ai/release-note/release-history",
        "lang": "英",
        "freq": "每月数篇",
        "use": "可灵视频与图像模型官方版本史（内容创作方向重点）",
        "grade": "A"
      },
      {
        "id": "official-15",
        "name": "Cursor Changelog",
        "url": "https://cursor.com/changelog",
        "lang": "英",
        "freq": "每周",
        "use": "AI 编程工具版本变更",
        "grade": "A"
      },
      {
        "id": "official-16",
        "name": "GitHub Changelog",
        "url": "https://github.blog/changelog/",
        "lang": "英",
        "freq": "每天",
        "use": "Copilot 功能上线第一时间",
        "grade": "A"
      }
    ]
  },
  {
    "id": "community",
    "no": "02",
    "title": "开源模型与开发者社区",
    "en": "COMMUNITY",
    "grade": "A",
    "desc": "看开源模型热度、推理框架版本和真实上手反馈。热度不等于质量，榜单只作背景。",
    "note": "硬性要求：引用 Star 数、下载量、榜单排名时，必须同时查项目文档、许可证、维护状态和真实使用反馈；榜单只作背景，不作「模型更好」的证明。",
    "items": [
      {
        "id": "community-1",
        "name": "Hugging Face Models Trending",
        "url": "https://huggingface.co/models?sort=trending",
        "lang": "英",
        "freq": "每天",
        "use": "观察开源模型热度与部署形态",
        "grade": "A"
      },
      {
        "id": "community-2",
        "name": "GitHub Trending",
        "url": "https://github.com/trending",
        "lang": "英",
        "freq": "每天",
        "use": "追踪破圈的 AI / Agent / MCP 新项目",
        "grade": "A"
      },
      {
        "id": "community-3",
        "name": "vLLM Releases",
        "url": "https://github.com/vllm-project/vllm/releases",
        "lang": "英",
        "freq": "每周",
        "use": "主流推理框架版本与模型支持",
        "grade": "A"
      },
      {
        "id": "community-4",
        "name": "llama.cpp Releases",
        "url": "https://github.com/ggml-org/llama.cpp/releases",
        "lang": "英",
        "freq": "每天",
        "use": "本地推理新模型与量化支持",
        "grade": "A"
      },
      {
        "id": "community-5",
        "name": "Ollama Releases",
        "url": "https://github.com/ollama/ollama/releases",
        "lang": "英",
        "freq": "每周",
        "use": "本地模型运行工具更新",
        "grade": "A"
      },
      {
        "id": "community-6",
        "name": "OpenRouter 模型列表",
        "url": "https://openrouter.ai/models",
        "lang": "英",
        "freq": "每天",
        "use": "新模型上架与 API 价格对比",
        "grade": "A"
      },
      {
        "id": "community-7",
        "name": "Artificial Analysis",
        "url": "https://artificialanalysis.ai/",
        "lang": "英",
        "freq": "每天",
        "use": "模型性能与价格的独立评测榜（B 级，须看测试条件）",
        "grade": "B"
      },
      {
        "id": "community-8",
        "name": "Chatbot Arena (LMArena)",
        "url": "https://arena.ai/",
        "lang": "英",
        "freq": "每天",
        "use": "盲测真实口碑，新模型发布后看实战表现（B 级）",
        "grade": "B"
      },
      {
        "id": "community-9",
        "name": "Simon Willison's Weblog",
        "url": "https://simonwillison.net/",
        "lang": "英",
        "freq": "每天",
        "use": "LLM 实战笔记，适合找可复现案例",
        "grade": "B"
      }
    ]
  },
  {
    "id": "media",
    "no": "03",
    "title": "AI 科技媒体",
    "en": "MEDIA",
    "grade": "C",
    "desc": "发现选题、补产业背景、找不同观点；不作为未经核实的确定事实引用。",
    "note": "使用边界：媒体用于「发现选题 + 补产业背景 + 找反方观点」，不作为未经核实的确定事实引用；不整篇复制或改写转载。",
    "items": [
      {
        "id": "media-1",
        "name": "量子位",
        "url": "https://www.qbitai.com/",
        "lang": "中",
        "freq": "每天",
        "use": "国内 AI 快讯与圈内动态",
        "grade": "C",
        "used": true
      },
      {
        "id": "media-2",
        "name": "36氪",
        "url": "https://www.36kr.com/feed",
        "lang": "中",
        "freq": "每天",
        "use": "产业与资本视角",
        "grade": "C",
        "used": true
      },
      {
        "id": "media-3",
        "name": "InfoQ 中文 AI",
        "url": "https://www.infoq.cn/topic/AI",
        "lang": "中",
        "freq": "每天",
        "use": "面向工程师的落地报道",
        "grade": "B"
      },
      {
        "id": "media-4",
        "name": "少数派",
        "url": "https://sspai.com/",
        "lang": "中",
        "freq": "每天",
        "use": "AI 工具效率实践，贴近本站普通用户定位",
        "grade": "B"
      },
      {
        "id": "media-5",
        "name": "宝玉的分享",
        "url": "https://baoyu.io/",
        "lang": "中",
        "freq": "每周",
        "use": "高质量英文 AI 文章中译，适合找海外线索",
        "grade": "C"
      },
      {
        "id": "media-6",
        "name": "阮一峰 科技爱好者周刊",
        "url": "https://www.ruanyifeng.com/blog/",
        "lang": "中",
        "freq": "每周",
        "use": "每周精选，适合补充选题",
        "grade": "C"
      },
      {
        "id": "media-7",
        "name": "虎嗅",
        "url": "https://www.huxiu.com/",
        "lang": "中",
        "freq": "每天",
        "use": "商业视角看 AI 产业",
        "grade": "C"
      },
      {
        "id": "media-8",
        "name": "MIT Technology Review AI",
        "url": "https://www.technologyreview.com/topic/artificial-intelligence/",
        "lang": "英",
        "freq": "每天",
        "use": "权威科技媒体的分析",
        "grade": "B",
        "used": true
      },
      {
        "id": "media-9",
        "name": "Ars Technica AI",
        "url": "https://arstechnica.com/ai/",
        "lang": "英",
        "freq": "每天",
        "use": "技术深度兼批判视角",
        "grade": "B",
        "used": true
      },
      {
        "id": "media-10",
        "name": "TechCrunch AI",
        "url": "https://techcrunch.com/category/artificial-intelligence/",
        "lang": "英",
        "freq": "每天多次",
        "use": "创业融资与产品发布",
        "grade": "B",
        "used": true
      },
      {
        "id": "media-11",
        "name": "The Verge AI",
        "url": "https://www.theverge.com/ai-artificial-intelligence",
        "lang": "英",
        "freq": "每天",
        "use": "消费级 AI 产品报道",
        "grade": "B"
      },
      {
        "id": "media-12",
        "name": "404 Media",
        "url": "https://www.404media.co/",
        "lang": "英",
        "freq": "每天",
        "use": "AI 灰色地带调查报道",
        "grade": "B"
      },
      {
        "id": "media-13",
        "name": "The Decoder",
        "url": "https://the-decoder.com/",
        "lang": "英",
        "freq": "每天",
        "use": "专注 AI 的新闻站",
        "grade": "B"
      }
    ]
  },
  {
    "id": "research",
    "no": "04",
    "title": "学术研究与政策监管",
    "en": "RESEARCH & POLICY",
    "grade": "A",
    "desc": "论文原文与技术结论，以及国内外的合规底线。涉及备案、隐私与数据出境时以此层为准。",
    "note": "涉及「备案、合规、个人隐私、企业数据出境」的观察文章，必须至少引用一条国内官方政策原文，不得只凭媒体解读下结论。",
    "items": [
      {
        "id": "research-1",
        "name": "arXiv cs.AI",
        "url": "https://arxiv.org/list/cs.AI/recent",
        "lang": "英",
        "freq": "每天",
        "use": "AI 论文第一现场",
        "grade": "A"
      },
      {
        "id": "research-2",
        "name": "Hugging Face Daily Papers",
        "url": "https://huggingface.co/papers",
        "lang": "英",
        "freq": "每天",
        "use": "社区投票的每日热门论文",
        "grade": "A"
      },
      {
        "id": "research-3",
        "name": "Epoch AI",
        "url": "https://epoch.ai/blog",
        "lang": "英",
        "freq": "每周",
        "use": "算力与模型规模趋势数据",
        "grade": "A"
      },
      {
        "id": "research-4",
        "name": "METR",
        "url": "https://metr.org/blog/",
        "lang": "英",
        "freq": "每月",
        "use": "前沿模型能力与风险评估",
        "grade": "A"
      },
      {
        "id": "research-5",
        "name": "国家网信办",
        "url": "https://www.cac.gov.cn/",
        "lang": "中",
        "freq": "每天",
        "use": "国内生成式 AI 备案与监管原文",
        "grade": "A"
      },
      {
        "id": "research-6",
        "name": "中国政府网 政策",
        "url": "https://www.gov.cn/zhengce/",
        "lang": "中",
        "freq": "每天",
        "use": "国家层面 AI 政策原文",
        "grade": "A"
      },
      {
        "id": "research-7",
        "name": "工业和信息化部",
        "url": "https://www.miit.gov.cn/",
        "lang": "中",
        "freq": "每天",
        "use": "AI 产业政策",
        "grade": "A"
      },
      {
        "id": "research-8",
        "name": "NIST AI",
        "url": "https://www.nist.gov/artificial-intelligence",
        "lang": "英",
        "freq": "每月",
        "use": "AI 风险框架与标准",
        "grade": "A"
      },
      {
        "id": "research-9",
        "name": "UK AI Security Institute",
        "url": "https://www.aisi.gov.uk/",
        "lang": "英",
        "freq": "每月数篇",
        "use": "英国 AI 安全评估",
        "grade": "A"
      }
    ]
  },
  {
    "id": "radar",
    "no": "05",
    "title": "选题雷达",
    "en": "RADAR",
    "grade": "D",
    "desc": "Newsletter 与聚合站，用来知道「发生了什么」、找长期趋势线索，每个事实都要回一手源核实。",
    "note": "注意：聚合站与 Newsletter 属于他人编辑加工成果，可以用于「知道发生了什么」，但文章里的每个事实都要回到第一层或原始论文/公告确认。",
    "items": [
      {
        "id": "radar-1",
        "name": "Import AI",
        "url": "https://importai.substack.com/",
        "lang": "",
        "freq": "",
        "use": "Jack Clark 的 AI 研究周报，适合找长期趋势线索",
        "grade": "C"
      },
      {
        "id": "radar-2",
        "name": "The Batch",
        "url": "https://www.deeplearning.ai/the-batch/",
        "lang": "",
        "freq": "",
        "use": "吴恩达团队周报，适合找易懂的解释角度",
        "grade": "C"
      },
      {
        "id": "radar-3",
        "name": "One Useful Thing",
        "url": "https://www.oneusefulthing.org/",
        "lang": "",
        "freq": "",
        "use": "Ethan Mollick 的 AI 实用观察，偏「对普通人意味着什么」",
        "grade": "C"
      },
      {
        "id": "radar-4",
        "name": "AI Snake Oil / Normal Tech",
        "url": "https://www.normaltech.ai/",
        "lang": "",
        "freq": "",
        "use": "理性评估 AI 炒作，用来平衡乐观叙事",
        "grade": "C"
      },
      {
        "id": "radar-5",
        "name": "知一刻",
        "url": "https://zhiyike.cn/",
        "lang": "",
        "freq": "",
        "use": "一事一卡、官方源优先；取其线索，不直接转载其合成卡",
        "grade": "D"
      }
    ]
  }
];
