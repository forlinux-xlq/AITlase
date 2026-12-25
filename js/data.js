/* ==========================================================================
   AI 探索站 · 内容数据层
   --------------------------------------------------------------------------
   所有页面内容都从这里读，HTML 里不写死任何一条资源。
   正式上线时把这份文件换成接口返回即可（字段保持一致）。

   资源字段说明
     id        唯一标识
     name/en   名称 / 英文名
     type      tool 工具 | model 模型资源 | agent 智能体 | local 本地部署
     cat       子分类，用于栏目页筛选
     pitch     一句话说清它是什么
     scene     什么情况下用得上
     url       官网地址
     fee       免费 | 免费+付费 | 按量付费 | 付费
     open      开源 | 闭源 | 商业 | 部分开源
     region    国内 | 国际
     lang      中文 | 英文 | 中文/英文
     tags      标签
     verified   最近核验时间（费用、可用性这类会变的信息以此为准）
     why        编辑推荐理由（可空）
   ========================================================================== */

const META = {
  name: 'AI 探索站',
  slogan: '发现 AI 世界，找到好工具，跟上 AI 发展',
  version: 'v1.3',
  updated: '2026-12-25'
};

/* ---------- 栏目（侧栏与顶部导航共用） ---------- */
const SECTIONS = [
  { id: 'news',      no: '01', kind: 'news',     title: 'AI 资讯',    en: 'NEWS',
    desc: '聚合中文与海外公开 RSS 源的最新 AI 动态，每条保留来源、日期与原文链接，点击即可直达原始报道。' },
  { id: 'tools',     no: '02', kind: 'resource', title: 'AI 工具',    en: 'TOOLS', type: 'tool',
    desc: '按具体任务找工具：对话、搜索、写作、图像、视频、音频、编程。每一条都写清费用和上手门槛。' },
  { id: 'models',    no: '03', kind: 'resource', title: '模型资源',   en: 'MODELS', type: 'model',
    desc: '模型社区、模型服务、数据集与评测榜单。想下载、想调用、想比较，都从这里进。' },
  { id: 'agents',    no: '04', kind: 'resource', title: 'Agent 智能体', en: 'AGENTS', type: 'agent',
    desc: '能自己拆步骤、调工具、把任务做完的 AI。按通用 Agent、工作流平台和专用 Agent 分开看。' },
  { id: 'local',     no: '05', kind: 'resource', title: '本地部署',   en: 'LOCAL', type: 'local',
    desc: '把模型装在自己电脑或服务器上：不联网也能用，数据不出门。从客户端到推理引擎都有。' },
  { id: 'tutorials', no: '06', kind: 'tutorial', title: '学习教程',   en: 'TUTORIALS',
    desc: '从认知到实操的一条线：先会用，再会调，最后能搭。每篇都是分步操作手册：可复制的命令与提示词、做完检查、常见翻车点，附官方文档与视频。' },
  { id: 'insights',  no: '07', kind: 'insight',  title: '行业观察',   en: 'INSIGHTS',
    desc: '编辑部整理的趋势、专题与观点。不追热点，只留下值得回看的东西。' }
];

/* ---------- 快速入口（首页宫格） ---------- */
const QUICK = ['siliconflow', 'huggingface', 'modelscope', 'ollama', 'lmstudio', 'chatgpt', 'claude', 'deepseek'];

/* ---------- 侧栏热门推荐 ---------- */
const HOT = ['deepseek', 'chatgpt', 'claude', 'doubao', 'tongyi'];

/* ---------- 资源库 ---------- */
const RESOURCES = [

  /* ================= AI 工具 · 对话助手（12） ================= */
  { id: 'doubao', name: '豆包', en: 'Doubao', type: 'tool', cat: '对话助手',
    pitch: '字节跳动的通用 AI 助手，手机和电脑都能用。', scene: '第一次接触 AI，想找个没有门槛的入口。',
    url: 'https://www.doubao.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['聊天', '写作', '多模态'], verified: '2026-12', why: '国内直连，注册即用，适合当第一站。' },

  { id: 'deepseek', name: 'DeepSeek', en: 'DeepSeek', type: 'tool', cat: '对话助手',
    pitch: '擅长推理和写代码，回答又长又认真。', scene: '需要把一件事想清楚，或者让它帮你读代码。',
    url: 'https://chat.deepseek.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['推理', '编程', '开源'], verified: '2026-12', why: '模型权重开放，价格低，国内直连。' },

  { id: 'kimi', name: 'Kimi', en: 'Kimi', type: 'tool', cat: '对话助手',
    pitch: '读长文档的好手，几十页的 PDF 丢进去就能总结。', scene: '读论文、看合同、整理会议纪要。',
    url: 'https://www.kimi.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['长文本', '阅读', '文档'], verified: '2026-12', why: '长文本场景的典型代表。' },

  { id: 'tongyi', name: '通义千问', en: 'Qwen', type: 'tool', cat: '对话助手',
    pitch: '阿里的全能助手，办公文档、会议记录都能接上。', scene: '日常办公，想在一个地方把文档和对话都办了。',
    url: 'https://tongyi.aliyun.com', fee: '免费', open: '部分开源', region: '国内', lang: '中文',
    tags: ['聊天', '办公', '多模态'], verified: '2026-12', why: 'Qwen 系列模型在开源社区影响力大。' },

  { id: 'yuanbao', name: '腾讯元宝', en: 'Yuanbao', type: 'tool', cat: '对话助手',
    pitch: '接入了混元和 DeepSeek 两个模型，还能读公众号文章。', scene: '微信生态里看公众号、整理信息。',
    url: 'https://yuanbao.tencent.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['聊天', '公众号', '微信'], verified: '2026-12', why: '独有的公众号内容源。' },

  { id: 'wenxin', name: '文心一言', en: 'ERNIE Bot', type: 'tool', cat: '对话助手',
    pitch: '百度出品，中文语感自然，和搜索结合得比较紧。', scene: '中文写作、查资料、日常问答。',
    url: 'https://yiyan.baidu.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['聊天', '搜索', '中文'], verified: '2026-12' },

  { id: 'chatgpt', name: 'ChatGPT', en: 'ChatGPT', type: 'tool', cat: '对话助手',
    pitch: '全球最知名的 AI 助手，插件和生态最全。', scene: '想用最成熟的产品，能接受自己解决网络环境。',
    url: 'https://chatgpt.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['聊天', '生态', '多模态'], verified: '2026-12', why: '产品成熟度与第三方生态仍是第一梯队。' },

  { id: 'claude', name: 'Claude', en: 'Claude', type: 'tool', cat: '对话助手',
    pitch: '写长文和分析文档的口碑之王。', scene: '改论文、写方案、读合同，需要长文质量的时候。',
    url: 'https://claude.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['写作', '长文', '文档'], verified: '2026-12', why: '长文写作与文档分析的口碑突出。' },

  { id: 'gemini', name: 'Gemini', en: 'Gemini', type: 'tool', cat: '对话助手',
    pitch: '谷歌的助手，和搜索、Gmail、文档打通。', scene: '已经在用谷歌全家桶的人。',
    url: 'https://gemini.google.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['聊天', '搜索', '办公'], verified: '2026-12' },

  { id: 'chatglm', name: '智谱清言', en: 'ChatGLM', type: 'tool', cat: '对话助手',
    pitch: '智谱 AI 的通用助手，GLM 系列模型，推理和中文都稳。', scene: '想要一个推理认真、还能调工具的国内助手。',
    url: 'https://chatglm.cn', fee: '免费', open: '部分开源', region: '国内', lang: '中文',
    tags: ['聊天', '推理', '国产'], verified: '2026-12', why: '模型有开源版本，国内直连，能力均衡。' },

  { id: 'grok', name: 'Grok', en: 'Grok', type: 'tool', cat: '对话助手',
    pitch: 'xAI 的助手，连着社交平台的实时信息。', scene: '想聊当下正在发生的事，或者要一点犀利视角。',
    url: 'https://grok.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['聊天', '实时', '搜索'], verified: '2026-12' },

  { id: 'lechat', name: 'Le Chat', en: 'Mistral Le Chat', type: 'tool', cat: '对话助手',
    pitch: '法国 Mistral 的对话助手，背后模型有开源版本。', scene: '想用欧洲模型，或者关注开源权重生态。',
    url: 'https://chat.mistral.ai', fee: '免费+付费', open: '部分开源', region: '国际', lang: '中文/英文',
    tags: ['聊天', '欧洲', '开源模型'], verified: '2026-12' },

  /* ================= AI 工具 · 搜索研究（8） ================= */
  { id: 'perplexity', name: 'Perplexity', en: 'Perplexity', type: 'tool', cat: '搜索研究',
    pitch: 'AI 搜索，问它问题它带着出处回答你。', scene: '查资料、做调研，需要能点开核对的来源。',
    url: 'https://www.perplexity.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['搜索', '引用', '调研'], verified: '2026-12', why: '带引用的 AI 搜索，开创了这一品类。' },

  { id: 'metaso', name: '秘塔 AI 搜索', en: 'Metaso', type: 'tool', cat: '搜索研究',
    pitch: '国产 AI 搜索，中文资料准，结论给参考链接。', scene: '用中文查资料，想要一份结构化的调研结果。',
    url: 'https://metaso.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['搜索', '引用', '国内'], verified: '2026-12' },

  { id: 'notebooklm', name: 'NotebookLM', en: 'NotebookLM', type: 'tool', cat: '搜索研究',
    pitch: '把一堆资料丢进去，它变成你的私人讲解员，还能生成播客。', scene: '学习一门课、啃一批报告，需要消化成自己的话。',
    url: 'https://notebooklm.google.com', fee: '免费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['资料', '学习', '播客'], verified: '2026-12', why: '只基于你给的资料回答，幻觉相对少。' },

  { id: 'tiangong', name: '天工 AI', en: 'Tiangong', type: 'tool', cat: '搜索研究',
    pitch: '昆仑万维的 AI 搜索与助手，中文长文和研报整理见长。', scene: '想快速看懂一个陌生话题，或者整理成长文。',
    url: 'https://www.tiangong.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['搜索', '长文', '研究'], verified: '2026-12' },

  { id: 'nano', name: '纳米 AI 搜索', en: 'Nami AI', type: 'tool', cat: '搜索研究',
    pitch: '360 的 AI 搜索，聚合多个模型，还带智能体广场。', scene: '一个入口想同时试几个模型和搜索。',
    url: 'https://bot.n.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['搜索', '多模型', '国内'], verified: '2026-12' },

  { id: 'iflow', name: '心流', en: 'iFlow', type: 'tool', cat: '搜索研究',
    pitch: '阿里旗下的 AI 搜索与研究助手，适合做主题式了解。', scene: '想把一个领域的问题一次性问清楚。',
    url: 'https://iflow.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['搜索', '研究', '国内'], verified: '2026-12' },

  { id: 'quark', name: '夸克', en: 'Quark', type: 'tool', cat: '搜索研究',
    pitch: '浏览器里的 AI 搜索，扫描文档、整理资料都能做。', scene: '手机上想边搜边存，顺手把文档丢进去问。',
    url: 'https://quark.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['搜索', '浏览器', '扫描'], verified: '2026-12' },

  { id: 'felo', name: 'Felo', en: 'Felo', type: 'tool', cat: '搜索研究',
    pitch: '多语言的 AI 搜索，能把结果整理成幻灯片或思维导图。', scene: '查外文资料，想直接得到一份结构化输出。',
    url: 'https://felo.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['搜索', '多语言', '整理'], verified: '2026-12' },

  /* ================= AI 工具 · 写作办公（8） ================= */
  { id: 'gamma', name: 'Gamma', en: 'Gamma', type: 'tool', cat: '写作办公',
    pitch: '给一句话，做出一份排版能看的 PPT。', scene: '急着交一份能看的汇报或提案。',
    url: 'https://gamma.app', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['PPT', '演示', '办公'], verified: '2026-12' },

  { id: 'notion', name: 'Notion AI', en: 'Notion AI', type: 'tool', cat: '写作办公',
    pitch: '笔记、文档和 AI 长在同一处，边写边改。', scene: '已经用 Notion 记东西的人。',
    url: 'https://www.notion.so/product/ai', fee: '付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['笔记', '写作', '知识库'], verified: '2026-12' },

  { id: 'canva', name: 'Canva 可画', en: 'Canva', type: 'tool', cat: '写作办公',
    pitch: '在线设计工具，AI 负责生图和排版。', scene: '做海报、小红书封面、简单物料。',
    url: 'https://www.canva.cn', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['设计', '海报', '模板'], verified: '2026-12' },

  { id: 'tingwu', name: '通义听悟', en: 'Tingwu', type: 'tool', cat: '写作办公',
    pitch: '在线会议、录音自动转文字，并整理成纪要。', scene: '开会、上课、采访，结束后只想要一份清楚的记录。',
    url: 'https://tingwu.aliyun.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['会议', '转写', '纪要'], verified: '2026-12', why: '中文会议纪要约法与区分说话人做得成熟。' },

  { id: 'feishuai', name: '飞书智能伙伴', en: 'Feishu AI', type: 'tool', cat: '写作办公',
    pitch: '长在飞书里的 AI：总结群聊、写文档、查知识库。', scene: '公司已经在用飞书，想让 AI 直接用内部资料。',
    url: 'https://www.feishu.cn/product/ai', fee: '付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['办公', '会议', '文档'], verified: '2026-12' },

  { id: 'wpsai', name: 'WPS AI', en: 'WPS AI', type: 'tool', cat: '写作办公',
    pitch: '在 Word、表格、PPT 里直接写、改、算。', scene: '习惯用 WPS 办公，不想换软件。',
    url: 'https://ai.wps.cn', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['办公', '文档', '写作'], verified: '2026-12' },

  { id: 'xiezuocat', name: '秘塔写作猫', en: 'Xiezuocat', type: 'tool', cat: '写作办公',
    pitch: '中文写作校对与改写，错别字和语病检查很细。', scene: '写完稿子想找个挑剔的编辑过一遍。',
    url: 'https://xiezuocat.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['写作', '校对', '中文'], verified: '2026-12' },

  { id: 'napkin', name: 'Napkin AI', en: 'Napkin AI', type: 'tool', cat: '写作办公',
    pitch: '把一段文字直接变成流程图、示意图，不用画。', scene: '写方案时需要配一张能讲清逻辑的图。',
    url: 'https://www.napkin.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['图表', '可视化', '写作'], verified: '2026-12' },

  /* ================= AI 工具 · 图像（8） ================= */
  { id: 'jimeng', name: '即梦', en: 'Jimeng', type: 'tool', cat: '图像',
    pitch: '说句话就出图，也能做短视频，国内直接访问。', scene: '做配图、封面、概念草图。',
    url: 'https://jimeng.jianying.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['画图', '出图', '视频'], verified: '2026-12', why: '国内访问稳定，中文提示词理解好。' },

  { id: 'comfyui', name: 'ComfyUI', en: 'ComfyUI', type: 'tool', cat: '图像',
    pitch: '节点式 AI 绘图工作流，专业玩家的标配。', scene: '想精确控制画面，或者把绘图流程固定下来复用。',
    url: 'https://www.comfy.org', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['画图', '工作流', '开源'], verified: '2026-12', why: '专业绘图工作流的开源标准。' },

  { id: 'civitai', name: 'Civitai', en: 'Civitai', type: 'tool', cat: '图像',
    pitch: '画图模型的聚集地，各种画风的 LoRA 都在这里。', scene: '找模型、找风格、找别人调好的配方。',
    url: 'https://civitai.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['模型', 'LoRA', '风格'], verified: '2026-12' },

  { id: 'wanxiang', name: '通义万相', en: 'Wanxiang', type: 'tool', cat: '图像',
    pitch: '阿里的文生图与视频生成工具，中文提示词友好。', scene: '做电商图、海报底图、中文场景配图。',
    url: 'https://tongyi.aliyun.com/wanxiang', fee: '免费', open: '部分开源', region: '国内', lang: '中文',
    tags: ['画图', '文生图', '国内'], verified: '2026-12' },

  { id: 'liblib', name: 'LiblibAI', en: 'LiblibAI', type: 'tool', cat: '图像',
    pitch: '国内 AI 绘画社区，在线跑 Stable Diffusion 和各种 LoRA。', scene: '没有好显卡，也想玩模型和风格。',
    url: 'https://www.liblib.art', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['画图', '模型', '社区'], verified: '2026-12', why: '国内画图模型和创作者最集中的社区。' },

  { id: 'yige', name: '文心一格', en: 'YiGe', type: 'tool', cat: '图像',
    pitch: '百度的 AI 绘图工具，偏中文意境和国风。', scene: '想要国风、水墨、节气一类的画面。',
    url: 'https://yige.baidu.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['画图', '国风', '国内'], verified: '2026-12' },

  { id: 'midjourney', name: 'Midjourney', en: 'Midjourney', type: 'tool', cat: '图像',
    pitch: '审美天花板级别的图像生成，出图质感稳定。', scene: '做视觉概念、海报、品牌风格探索。',
    url: 'https://www.midjourney.com', fee: '付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['画图', '风格', '设计'], verified: '2026-12', why: '画面审美与风格一致性长期是标杆。' },

  { id: 'ideogram', name: 'Ideogram', en: 'Ideogram', type: 'tool', cat: '图像',
    pitch: '图里的英文文字写得准，适合做海报和 Logo 草案。', scene: '需要画面里带标题、标语、包装字。',
    url: 'https://ideogram.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['画图', '文字', '海报'], verified: '2026-12' },

  /* ================= AI 工具 · 视频（8） ================= */
  { id: 'kling', name: '可灵', en: 'Kling', type: 'tool', cat: '视频',
    pitch: '把文字变成视频，也可以让一张老照片动起来。', scene: '做短视频素材、产品演示、创意短片。',
    url: 'https://klingai.kuaishou.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['视频', '生成', '国内'], verified: '2026-12', why: '国内可直接访问的视频生成工具。' },

  { id: 'jianying', name: '剪映', en: 'CapCut', type: 'tool', cat: '视频',
    pitch: '剪辑软件里长出了 AI：自动字幕、智能成片、数字人。', scene: '日常剪短视频，想让 AI 省掉重复劳动。',
    url: 'https://www.capcut.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['剪辑', '字幕', '短视频'], verified: '2026-12' },

  { id: 'hailuo', name: '海螺 AI', en: 'Hailuo AI', type: 'tool', cat: '视频',
    pitch: 'MiniMax 的视频生成工具，画面运动和人物表情自然。', scene: '做有镜头感的短视频片段。',
    url: 'https://hailuoai.video', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['视频', '生成', '国内'], verified: '2026-12', why: '人物表现和镜头运动是它的长项。' },

  { id: 'vidu', name: 'Vidu', en: 'Vidu', type: 'tool', cat: '视频',
    pitch: '生数科技的视频生成，多主体参照和一致性做得不错。', scene: '想让同一个角色在不同镜头里长得一样。',
    url: 'https://www.vidu.cn', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['视频', '角色一致', '国内'], verified: '2026-12' },

  { id: 'qingying', name: '智谱清影', en: 'CogVideo', type: 'tool', cat: '视频',
    pitch: '智谱的文生视频与图生视频，免费额度友好。', scene: '先低成本试试视频生成效果。',
    url: 'https://chatglm.cn/video', fee: '免费', open: '部分开源', region: '国内', lang: '中文',
    tags: ['视频', '生成', '国内'], verified: '2026-12' },

  { id: 'runway', name: 'Runway', en: 'Runway', type: 'tool', cat: '视频',
    pitch: '专业视频生成与编辑平台，影视和广告团队常用。', scene: '要做可控性强的镜头、抠像、风格化。',
    url: 'https://runwayml.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['视频', '专业', '编辑'], verified: '2026-12' },

  { id: 'pika', name: 'Pika', en: 'Pika', type: 'tool', cat: '视频',
    pitch: '轻量好上手的短视频生成，特效玩法多。', scene: '做社交媒体上的创意短片和特效。',
    url: 'https://pika.art', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['视频', '特效', '生成'], verified: '2026-12' },

  { id: 'zhiying', name: '腾讯智影', en: 'Tencent Zhiying', type: 'tool', cat: '视频',
    pitch: '在线剪辑加数字人播报，会议和口播视频都能做。', scene: '做口播视频、培训课件、数字人主持。',
    url: 'https://zenvideo.qq.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['视频', '数字人', '剪辑'], verified: '2026-12' },

  /* ================= AI 工具 · 音频（8） ================= */
  { id: 'suno', name: 'Suno', en: 'Suno', type: 'tool', cat: '音频',
    pitch: '输入歌词或一段描述，生成一首完整的歌。', scene: '做配乐、做短视频 BGM、玩票写歌。',
    url: 'https://suno.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['音乐', '歌曲', '生成'], verified: '2026-12' },

  { id: 'xunfei', name: '讯飞听见', en: 'iFlytek Hearing', type: 'tool', cat: '音频',
    pitch: '录音转文字，会议记录自动整理成纪要。', scene: '开会、采访、上课，需要一份文字稿。',
    url: 'https://www.iflyrec.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['语音转写', '会议', '纪要'], verified: '2026-12' },

  { id: 'moyin', name: '魔音工坊', en: 'Moyin', type: 'tool', cat: '音频',
    pitch: '中文 AI 配音，几十种音色，能调语速和情绪。', scene: '给短视频配音、做有声书、广告旁白。',
    url: 'https://www.moyin.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['配音', '语音', '短视频'], verified: '2026-12' },

  { id: 'elevenlabs', name: 'ElevenLabs', en: 'ElevenLabs', type: 'tool', cat: '音频',
    pitch: '英文配音与声音克隆的头部产品，情感自然。', scene: '做英文旁白、播客，或者需要细腻语气。',
    url: 'https://elevenlabs.io', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['配音', '声音克隆', 'API'], verified: '2026-12' },

  { id: 'fishaudio', name: 'Fish Audio', en: 'Fish Audio', type: 'tool', cat: '音频',
    pitch: '开源语音合成与声音克隆，中英文都支持。', scene: '想低成本生成配音，或本地部署语音模型。',
    url: 'https://fish.audio', fee: '免费+付费', open: '开源', region: '国际', lang: '中文/英文',
    tags: ['语音', '克隆', '开源'], verified: '2026-12' },

  { id: 'udio', name: 'Udio', en: 'Udio', type: 'tool', cat: '音频',
    pitch: '另一个 AI 音乐生成器，擅长细调片段与风格。', scene: '想把一首歌的某一段单独重做。',
    url: 'https://www.udio.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['音乐', '生成', '作曲'], verified: '2026-12' },

  { id: 'xunfeizuo', name: '讯飞智作', en: 'Xunfei Zhizuo', type: 'tool', cat: '音频',
    pitch: '科大讯飞的配音与数字人工具，主打中文口播。', scene: '做企业宣传、培训视频、虚拟主播。',
    url: 'https://peiyin.xunfei.cn', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['配音', '数字人', '国内'], verified: '2026-12' },

  { id: 'tianyin', name: '网易天音', en: 'NetEase Tianyin', type: 'tool', cat: '音频',
    pitch: '网易的 AI 音乐创作工具，写词、编曲、演唱都能试。', scene: '完全不懂乐理，也想做一首自己的歌。',
    url: 'https://tianyin.163.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['音乐', '编曲', '国内'], verified: '2026-12' },

  /* ================= AI 工具 · 编程（8） ================= */
  { id: 'cursor', name: 'Cursor', en: 'Cursor', type: 'tool', cat: '编程',
    pitch: '长在编辑器里的 AI，能读整个项目再改代码。', scene: '写代码时想让 AI 不只是补全，而是能改整个文件。',
    url: 'https://cursor.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['编程', '编辑器', '补全'], verified: '2026-12', why: '目前最主流的 AI 编程编辑器。' },

  { id: 'lingma', name: '通义灵码', en: 'Lingma', type: 'tool', cat: '编程',
    pitch: '阿里出的编程助手，插件形式装进 IDE，国内直连。', scene: '在国内网络环境下写代码，不想折腾。',
    url: 'https://lingma.aliyun.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['编程', '插件', '国内'], verified: '2026-12' },

  { id: 'copilot', name: 'GitHub Copilot', en: 'GitHub Copilot', type: 'tool', cat: '编程',
    pitch: '最早普及的 AI 编程助手，和 GitHub 生态贴得最紧。', scene: '在 VS Code、JetBrains 里想让补全顺手。',
    url: 'https://github.com/features/copilot', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['编程', '补全', 'IDE'], verified: '2026-12' },

  { id: 'claudecode', name: 'Claude Code', en: 'Claude Code', type: 'tool', cat: '编程',
    pitch: '在终端里干活的编程 Agent，能读项目、改文件、跑测试。', scene: '想让 AI 直接接手一个开发任务，而不只是聊天。',
    url: 'https://claude.com/product/claude-code', fee: '付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['编程', '终端', 'Agent'], verified: '2026-12', why: '终端 Agent 类工具里完成度较高的一个。' },

  { id: 'trae', name: 'Trae', en: 'Trae', type: 'tool', cat: '编程',
    pitch: '字节做的 AI IDE，中文界面，国内也能直接用。', scene: '想用 Cursor 同类体验，但网络或付费不方便。',
    url: 'https://www.trae.ai', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['编程', 'IDE', '国内'], verified: '2026-12' },

  { id: 'windsurf', name: 'Windsurf', en: 'Windsurf', type: 'tool', cat: '编程',
    pitch: '另一款 AI 编辑器，主打 Agent 模式和上下文理解。', scene: '想对比 Cursor 之外的第二选择。',
    url: 'https://windsurf.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['编程', 'IDE', 'Agent'], verified: '2026-12' },

  { id: 'v0', name: 'v0', en: 'v0', type: 'tool', cat: '编程',
    pitch: 'Vercel 的生成式前端：描述界面，直接给你能跑的代码。', scene: '快速做一个落地页或后台原型。',
    url: 'https://v0.app', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['前端', '生成', '界面'], verified: '2026-12' },

  { id: 'comate', name: '文心快码', en: 'Comate', type: 'tool', cat: '编程',
    pitch: '百度的编程助手，中文注释和国内环境适配好。', scene: '团队里用中文沟通多，想少折腾。',
    url: 'https://comate.baidu.com', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['编程', '插件', '国内'], verified: '2026-12' },

  /* ================= 模型资源 · 模型社区（7） ================= */
  { id: 'huggingface', name: 'Hugging Face', en: 'Hugging Face', type: 'model', cat: '模型社区',
    pitch: '全球最大的模型仓库，几百万个模型和数据集。', scene: '下载模型、找数据集、看论文与 Demo。',
    url: 'https://huggingface.co', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['模型', '数据集', '开源'], verified: '2026-12', why: '开源模型生态的中心节点。' },

  { id: 'modelscope', name: 'ModelScope 魔搭', en: 'ModelScope', type: 'model', cat: '模型社区',
    pitch: '阿里的中文模型社区，国内下载快，有中文模型专区。', scene: '英文不好，或者国内访问 Hugging Face 慢。',
    url: 'https://modelscope.cn', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['模型', '数据集', '中文'], verified: '2026-12', why: '国内访问的镜像与补充。' },

  { id: 'giteeai', name: 'Gitee AI', en: 'Gitee AI', type: 'model', cat: '模型社区',
    pitch: '码云做的模型广场，国内访问快，主打在线推理与托管。', scene: '想在线试一试模型，不想本地装环境。',
    url: 'https://ai.gitee.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['模型', '托管', '国内'], verified: '2026-12' },

  { id: 'wisemodel', name: '始智 AI', en: 'WiseModel', type: 'model', cat: '模型社区',
    pitch: '国内开源模型社区，聚合国产模型与下载镜像。', scene: '想找国产模型，希望国内高速下载。',
    url: 'https://www.wisemodel.cn', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['社区', '模型', '中文'], verified: '2026-12' },

  { id: 'modelers', name: '魔乐社区', en: 'Modelers', type: 'model', cat: '模型社区',
    pitch: '中国电信做的模型社区，模型、数据集和服务都有。', scene: '想找另一条国内模型下载渠道。',
    url: 'https://modelers.cn', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['社区', '模型', '国内'], verified: '2026-12' },

  { id: 'opencsg', name: 'OpenCSG', en: 'OpenCSG', type: 'model', cat: '模型社区',
    pitch: '偏企业和开发者的开源模型社区，带模型评测与托管。', scene: '想比较模型，或者找可商用的开源模型。',
    url: 'https://opencsg.com', fee: '免费', open: '开源', region: '国内', lang: '中文/英文',
    tags: ['社区', '模型', '数据集'], verified: '2026-12' },

  { id: 'flagopen', name: '智源 FlagOpen', en: 'FlagOpen', type: 'model', cat: '模型社区',
    pitch: '智源研究院的大模型开源技术体系，含模型、评测与工具。', scene: '想系统了解国产开源模型与评测基准。',
    url: 'https://flagopen.baai.ac.cn', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['模型', '评测', '开源'], verified: '2026-12' },

  /* ================= 模型资源 · 数据集与评测（8） ================= */
  { id: 'kaggle', name: 'Kaggle', en: 'Kaggle', type: 'model', cat: '数据集与评测',
    pitch: '数据集和模型都在这里，还能免费借用 GPU 跑一跑。', scene: '学机器学习、练手、找公开数据。',
    url: 'https://www.kaggle.com/models', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['数据集', 'GPU', '竞赛'], verified: '2026-12' },

  { id: 'tianchi', name: '阿里云天池', en: 'Tianchi', type: 'model', cat: '数据集与评测',
    pitch: '国内的数据集与 AI 竞赛平台，中文数据多。', scene: '找中文数据集，或者参加比赛练手。',
    url: 'https://tianchi.aliyun.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['数据集', '竞赛', '国内'], verified: '2026-12' },

  { id: 'heywhale', name: '和鲸社区', en: 'Heywhale', type: 'model', cat: '数据集与评测',
    pitch: '中文数据科学社区，数据集、Notebook 和实训都在上面。', scene: '学生或转行学习，想找带教程的练习项目。',
    url: 'https://www.heywhale.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['数据集', '练习', '中文'], verified: '2026-12' },

  { id: 'lmarena', name: 'LMArena', en: 'LMArena', type: 'model', cat: '数据集与评测',
    pitch: 'Chatbot Arena 榜单：用匿名对投票排出模型口碑。', scene: '想知道大家实际用下来哪个模型更强。',
    url: 'https://lmarena.ai', fee: '免费', open: '闭源', region: '国际', lang: '英文',
    tags: ['评测', '排名', '对比'], verified: '2026-12', why: '最广泛被引用的模型“群众口碑”榜单。' },

  { id: 'artificialanalysis', name: 'Artificial Analysis', en: 'Artificial Analysis', type: 'model', cat: '数据集与评测',
    pitch: '把模型的智能、速度、价格放在一张表里比。', scene: '选模型时想同时看效果和调用成本。',
    url: 'https://artificialanalysis.ai', fee: '免费', open: '闭源', region: '国际', lang: '英文',
    tags: ['评测', '价格', '速度'], verified: '2026-12' },

  { id: 'opencompass', name: 'OpenCompass', en: 'OpenCompass', type: 'model', cat: '数据集与评测',
    pitch: '上海 AI 实验室的开源评测体系，中文榜单常被引用。', scene: '想用中文基准看国产模型水平。',
    url: 'https://opencompass.org.cn', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['评测', '榜单', '开源'], verified: '2026-12' },

  { id: 'superclue', name: 'SuperCLUE', en: 'SuperCLUE', type: 'model', cat: '数据集与评测',
    pitch: '中文大模型综合评测报告，偏能力维度拆解。', scene: '需要看中文语境下模型的细分能力对比。',
    url: 'https://www.superclueai.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['评测', '中文', '榜单'], verified: '2026-12' },

  { id: 'swebench', name: 'SWE-bench', en: 'SWE-bench', type: 'model', cat: '数据集与评测',
    pitch: '用真实代码仓库的 issue 评测编程能力，AI 编程的硬指标。', scene: '判断一个编程模型或 Agent 到底能不能干活。',
    url: 'https://www.swebench.com', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['评测', '编程', '基准'], verified: '2026-12' },

  /* ================= 模型资源 · 模型服务（16） ================= */
  { id: 'siliconflow', name: '硅基流动', en: 'SiliconFlow', type: 'model', cat: '模型服务',
    pitch: '一个 Key 调用几百个开源模型，新用户送额度。', scene: '想让程序或应用接上 AI，又不想自己搭环境。',
    url: 'https://siliconflow.cn', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '开源模型', '聚合'], verified: '2026-12', why: '国内调用开源模型最常用的入口之一。' },

  { id: 'bailian', name: '阿里云百炼', en: 'Bailian', type: 'model', cat: '模型服务',
    pitch: '通义系列加上百个模型，企业场景和发票合规都齐。', scene: '公司要接入 AI，需要正规采购和对公流程。',
    url: 'https://bailian.console.aliyun.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '通义', '企业'], verified: '2026-12' },

  { id: 'ark', name: '火山方舟', en: 'Ark', type: 'model', cat: '模型服务',
    pitch: '字节跳动的模型平台，豆包系列都在这里。', scene: '想用豆包系列模型做应用，或者要低延迟语音能力。',
    url: 'https://console.volcengine.com/ark', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '豆包', '企业'], verified: '2026-12' },

  { id: 'deepseekapi', name: 'DeepSeek 开放平台', en: 'DeepSeek API', type: 'model', cat: '模型服务',
    pitch: '官方 API，价格便宜，写代码类任务性价比高。', scene: '预算有限，主要拿模型做推理和代码。',
    url: 'https://platform.deepseek.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '便宜', '编程'], verified: '2026-12', why: '同档位里价格优势明显。' },

  { id: 'bigmodel', name: '智谱 BigModel', en: 'BigModel', type: 'model', cat: '模型服务',
    pitch: 'GLM 系列，也有免费额度的模型可以先试。', scene: '想低成本试一个国产模型。',
    url: 'https://open.bigmodel.cn', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', 'GLM', '免费额度'], verified: '2026-12' },

  { id: 'moonshot', name: 'Moonshot 开放平台', en: 'Moonshot', type: 'model', cat: '模型服务',
    pitch: 'Kimi 背后的模型，长文本处理能力突出。', scene: '喂长文档、合同、书稿，需要长上下文。',
    url: 'https://platform.moonshot.cn', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', 'Kimi', '长文本'], verified: '2026-12' },

  { id: 'minimax', name: 'MiniMax 开放平台', en: 'MiniMax', type: 'model', cat: '模型服务',
    pitch: '语音合成和视频生成见长，做有声内容会用到。', scene: '做配音、数字人、语音交互产品。',
    url: 'https://platform.minimaxi.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '语音', '视频'], verified: '2026-12' },

  { id: 'qianfan', name: '百度智能云千帆', en: 'Qianfan', type: 'model', cat: '模型服务',
    pitch: '文心系列与第三方模型都能调，企业服务配套全。', scene: '公司用百度云，想顺带把模型接进去。',
    url: 'https://qianfan.cloud.baidu.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '文心', '企业'], verified: '2026-12' },

  { id: 'hunyuan', name: '腾讯云混元', en: 'Hunyuan', type: 'model', cat: '模型服务',
    pitch: '腾讯混元系列的模型 API 与精调平台。', scene: '做企业应用，或者想用混元的多模态能力。',
    url: 'https://hunyuan.cloud.tencent.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '混元', '企业'], verified: '2026-12' },

  { id: 'xinghuoapi', name: '讯飞星火开放平台', en: 'Spark API', type: 'model', cat: '模型服务',
    pitch: '讯飞星火系列的模型 API，语音与中文场景是长项。', scene: '做语音交互、口语测评、中文问答产品。',
    url: 'https://xinghuo.xfyun.cn', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '语音', '星火'], verified: '2026-12' },

  { id: 'stepfun', name: '阶跃星辰', en: 'StepFun', type: 'model', cat: '模型服务',
    pitch: '阶跃系列的多模态与语音模型 API。', scene: '做对话、配音、多模态理解类应用。',
    url: 'https://platform.stepfun.com', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '多模态', '语音'], verified: '2026-12' },

  { id: 'openrouter', name: 'OpenRouter', en: 'OpenRouter', type: 'model', cat: '模型服务',
    pitch: '一个账号调各家模型，方便做横向对比。', scene: '同时试几个模型，不想四处注册。',
    url: 'https://openrouter.ai', fee: '按量付费', open: '商业', region: '国际', lang: '英文',
    tags: ['API', '聚合', '对比'], verified: '2026-12' },

  { id: 'replicate', name: 'Replicate', en: 'Replicate', type: 'model', cat: '模型服务',
    pitch: '在云端跑开源模型，不用自己配环境，按次付费。', scene: '想先试试效果，再决定要不要自己搭。',
    url: 'https://replicate.com', fee: '按量付费', open: '商业', region: '国际', lang: '英文',
    tags: ['云端', '开源模型', 'API'], verified: '2026-12' },

  { id: 'together', name: 'Together AI', en: 'Together AI', type: 'model', cat: '模型服务',
    pitch: '大量开源模型的推理与微调服务，价格透明。', scene: '想在海外环境部署开源模型推理。',
    url: 'https://www.together.ai', fee: '按量付费', open: '商业', region: '国际', lang: '英文',
    tags: ['API', '开源模型', '推理'], verified: '2026-12' },

  { id: 'groq', name: 'Groq', en: 'Groq', type: 'model', cat: '模型服务',
    pitch: '以速度著称的推理服务，一个 token 生成得飞快。', scene: '做实时语音或对延迟敏感的应用。',
    url: 'https://console.groq.com', fee: '按量付费', open: '商业', region: '国际', lang: '英文',
    tags: ['API', '速度', '推理'], verified: '2026-12', why: '低延迟场景里被广泛使用的推理加速平台。' },

  { id: '302ai', name: '302.AI', en: '302.AI', type: 'model', cat: '模型服务',
    pitch: '按量付费的模型聚合平台，模型多、中文界面、免月费。', scene: '个人或小团队想一次性试很多模型。',
    url: 'https://302.ai', fee: '按量付费', open: '商业', region: '国内', lang: '中文',
    tags: ['API', '聚合', '国内'], verified: '2026-12' },

  /* ================= Agent 智能体 · 通用 Agent（6） ================= */
  { id: 'manus', name: 'Manus', en: 'Manus', type: 'agent', cat: '通用 Agent',
    pitch: '你给一个任务，它自己拆步骤去做，最后交结果。', scene: '要一份调研报告、一个表格，或者一串连续操作。',
    url: 'https://manus.im', fee: '付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['通用', '自主', '任务'], verified: '2026-12', why: '通用 Agent 里较早把“交付结果”做完整的。' },

  { id: 'autoglm', name: '智谱清言', en: 'AutoGLM', type: 'agent', cat: '通用 Agent',
    pitch: '智谱做的手机 Agent，让 AI 替你操作手机。', scene: '点外卖、订票、查信息，想让 AI 帮你点。',
    url: 'https://autoglm.zhipuai.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['手机', '操作', '国内'], verified: '2026-12' },

  { id: 'genspark', name: 'Genspark', en: 'Genspark', type: 'agent', cat: '通用 Agent',
    pitch: '一个入口调多种工具：搜索、写报告、做表、生成页面。', scene: '让 AI 一次把调研到成稿的活干完。',
    url: 'https://www.genspark.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['通用', '研究', '生成'], verified: '2026-12' },

  { id: 'flowith', name: 'Flowith', en: 'Flowith', type: 'agent', cat: '通用 Agent',
    pitch: '画布式的 AI 工作台，多个任务可以并行推进。', scene: '想同时开几条线做内容，而不是一句一句问。',
    url: 'https://flowith.io', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['通用', '画布', '并行'], verified: '2026-12' },

  { id: 'skywork', name: 'Skywork', en: 'Skywork', type: 'agent', cat: '通用 Agent',
    pitch: '昆仑万维的 Agent 产品，擅长生成报告、PPT 和文档。', scene: '需要一份结构完整的分析报告或演示稿。',
    url: 'https://www.skywork.ai', fee: '免费+付费', open: '闭源', region: '国际', lang: '中文/英文',
    tags: ['通用', '办公', '报告'], verified: '2026-12' },

  { id: 'cozespace', name: '扣子空间', en: 'Coze Space', type: 'agent', cat: '通用 Agent',
    pitch: '字节的通用 AI 助手，能拆任务、调工具、输出文档。', scene: '想把一个复杂任务直接交给 Agent 完成。',
    url: 'https://space.coze.cn', fee: '免费+付费', open: '闭源', region: '国内', lang: '中文',
    tags: ['通用', '任务', '国内'], verified: '2026-12' },

  /* ================= Agent 智能体 · 工作流平台（8） ================= */
  { id: 'coze', name: '扣子 Coze', en: 'Coze', type: 'agent', cat: '工作流平台',
    pitch: '不写代码，拖拉拽就能搭一个自己的 AI 机器人。', scene: '想做个客服、资料查询机器人，且不太会编程。',
    url: 'https://www.coze.cn', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['无代码', '机器人', '工作流'], verified: '2026-12', why: '零代码搭 Agent 的国内首选。' },

  { id: 'dify', name: 'Dify', en: 'Dify', type: 'agent', cat: '工作流平台',
    pitch: '搭 AI 应用的工作台，有云端版也能自己部署。', scene: '小团队想给自己做一个内部 AI 工具。',
    url: 'https://dify.ai', fee: '免费+付费', open: '开源', region: '国际', lang: '中文/英文',
    tags: ['工作流', '知识库', '开源'], verified: '2026-12', why: '开源、中文友好、上手成本低。' },

  { id: 'n8n', name: 'n8n', en: 'n8n', type: 'agent', cat: '工作流平台',
    pitch: '把邮箱、表格和 AI 串起来自动跑。', scene: '有重复的跨工具操作，想自动化。',
    url: 'https://n8n.io', fee: '免费+付费', open: '开源', region: '国际', lang: '英文',
    tags: ['自动化', '串联', '开源'], verified: '2026-12' },

  { id: 'fastgpt', name: 'FastGPT', en: 'FastGPT', type: 'agent', cat: '工作流平台',
    pitch: '把文档变成能问答的机器人，中文界面。', scene: '给公司做知识库问答。',
    url: 'https://fastgpt.in', fee: '免费+付费', open: '开源', region: '国内', lang: '中文',
    tags: ['知识库', '问答', '开源'], verified: '2026-12' },

  { id: 'ragflow', name: 'RAGFlow', en: 'RAGFlow', type: 'agent', cat: '工作流平台',
    pitch: '把公司文档变成问答助手，对表格和扫描件解析做得比较好。', scene: '文档里有大量表格和图片，需要被读懂。',
    url: 'https://ragflow.io', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['知识库', '检索', '开源'], verified: '2026-12' },

  { id: 'zapier', name: 'Zapier', en: 'Zapier', type: 'agent', cat: '工作流平台',
    pitch: '上万种 SaaS 应用的自动化工坊，AI 是其中一环。', scene: '用了很多海外 SaaS，想把它们连起来。',
    url: 'https://zapier.com', fee: '付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['自动化', '集成', 'SaaS'], verified: '2026-12' },

  { id: 'make', name: 'Make', en: 'Make', type: 'agent', cat: '工作流平台',
    pitch: '可视化自动化平台，流程图式编排，AI 节点也支持。', scene: '想把表单、邮件、表格和 AI 串成一条线。',
    url: 'https://www.make.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['自动化', '可视化', '集成'], verified: '2026-12' },

  { id: 'yuanqi', name: '腾讯元器', en: 'Yuanqi', type: 'agent', cat: '工作流平台',
    pitch: '腾讯的智能体搭建平台，搭好的机器人可放进微信和 QQ。', scene: '想让自己的机器人在微信生态里被用到。',
    url: 'https://yuanqi.tencent.com', fee: '免费', open: '闭源', region: '国内', lang: '中文',
    tags: ['智能体', '微信', '国内'], verified: '2026-12' },

  /* ================= Agent 智能体 · 专用 Agent（8） ================= */
  { id: 'devin', name: 'Devin', en: 'Devin', type: 'agent', cat: '专用 Agent',
    pitch: '能自己写代码、跑测试、提 PR 的 AI 软件工程师。', scene: '有一些明确的小开发任务，想交给 AI 先做一版。',
    url: 'https://devin.ai', fee: '付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['编程', '自主', '工程师'], verified: '2026-12' },

  { id: 'openhands', name: 'OpenHands', en: 'OpenHands', type: 'agent', cat: '专用 Agent',
    pitch: '开源的编程 Agent，能读写文件、执行命令、改代码库。', scene: '想自己部署一个编程 Agent，不依赖闭源服务。',
    url: 'https://www.all-hands.dev', fee: '免费+付费', open: '开源', region: '国际', lang: '英文',
    tags: ['编程', '开源', 'Agent'], verified: '2026-12' },

  { id: 'browseruse', name: 'Browser Use', en: 'Browser Use', type: 'agent', cat: '专用 Agent',
    pitch: '让 AI 像人一样操作浏览器：点击、填写、抓取信息。', scene: '要重复在网页上填表、查数据、下载文件。',
    url: 'https://browser-use.com', fee: '免费+付费', open: '开源', region: '国际', lang: '英文',
    tags: ['浏览器', '自动化', '开源'], verified: '2026-12' },

  { id: 'elicit', name: 'Elicit', en: 'Elicit', type: 'agent', cat: '专用 Agent',
    pitch: '专门读论文的研究助手，能把几十篇文献整理成对照表。', scene: '写综述、做文献调研、找研究空白。',
    url: 'https://elicit.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['文献', '研究', '论文'], verified: '2026-12' },

  { id: 'consensus', name: 'Consensus', en: 'Consensus', type: 'agent', cat: '专用 Agent',
    pitch: '用问题搜论文，直接告诉你学界结论和证据强度。', scene: '想知道“某个说法有没有研究支持”。',
    url: 'https://consensus.app', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['论文', '检索', '证据'], verified: '2026-12' },

  { id: 'scispace', name: 'SciSpace', en: 'SciSpace', type: 'agent', cat: '专用 Agent',
    pitch: '读论文的 AI 助手：解释公式、术语，边读边问。', scene: '啃英文论文，遇到看不懂的段落和公式。',
    url: 'https://scispace.com', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['论文', '阅读', '写作'], verified: '2026-12' },

  { id: 'storm', name: 'STORM', en: 'STORM', type: 'agent', cat: '专用 Agent',
    pitch: '斯坦福的开源研究写作 Agent，会先提问再带着引用写成长文。', scene: '想生成一篇结构完整的调研报告或百科条目。',
    url: 'https://storm.genie.stanford.edu', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['研究', '长文', '开源'], verified: '2026-12' },

  { id: 'gptr', name: 'GPT Researcher', en: 'GPT Researcher', type: 'agent', cat: '专用 Agent',
    pitch: '开源的自动调研 Agent，给定题目就产出带来源的报告。', scene: '想自己部署一套做行业或竞品研究的工具。',
    url: 'https://gptr.dev', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['研究', '报告', '开源'], verified: '2026-12' },

  /* ================= 本地部署 · 客户端（8） ================= */
  { id: 'lmstudio', name: 'LM Studio', en: 'LM Studio', type: 'local', cat: '客户端',
    pitch: '图形界面，点几下就能下载模型并对话。', scene: '完全不想碰命令行。',
    url: 'https://lmstudio.ai', fee: '免费', open: '闭源', region: '国际', lang: '英文',
    tags: ['图形界面', '可视化', '下载'], verified: '2026-12', why: '对非开发者最友好的本地客户端。' },

  { id: 'jan', name: 'Jan', en: 'Jan', type: 'local', cat: '客户端',
    pitch: '开源的本地客户端，界面像 ChatGPT。', scene: '想要一个开源的、可自托管的本地聊天客户端。',
    url: 'https://jan.ai', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['客户端', '开源', '界面'], verified: '2026-12' },

  { id: 'gpt4all', name: 'GPT4All', en: 'GPT4All', type: 'local', cat: '客户端',
    pitch: '轻量的本地聊天工具，老电脑也能跑小模型。', scene: '电脑配置一般，只想先试试本地模型。',
    url: 'https://www.nomic.ai/gpt4all', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['轻量', '老电脑', '本地'], verified: '2026-12' },

  { id: 'cherry', name: 'Cherry Studio', en: 'Cherry Studio', type: 'local', cat: '客户端',
    pitch: '国产开源桌面客户端，一个界面接多家模型和本地 Ollama。', scene: '想在一个软件里同时用云端和本地模型。',
    url: 'https://www.cherry-ai.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
    tags: ['客户端', '多模型', '中文'], verified: '2026-12', why: '中文用户里口碑很好的多模型桌面客户端。' },

  { id: 'chatbox', name: 'Chatbox', en: 'Chatbox', type: 'local', cat: '客户端',
    pitch: '跨平台的 AI 客户端，支持 API 与本地模型，界面干净。', scene: '想用一个轻量软件把各种 Key 管起来。',
    url: 'https://chatboxai.app', fee: '免费+付费', open: '开源', region: '国内', lang: '中文/英文',
    tags: ['客户端', '桌面', 'API'], verified: '2026-12' },

  { id: 'lobe', name: 'LobeChat', en: 'LobeChat', type: 'local', cat: '客户端',
    pitch: '开源 AI 聊天框架，插件、角色、知识库都有，可自托管。', scene: '想搭一个属于自己的 ChatGPT 界面。',
    url: 'https://lobehub.com', fee: '免费', open: '开源', region: '国内', lang: '中文/英文',
    tags: ['客户端', '界面', '插件'], verified: '2026-12' },

  { id: 'msty', name: 'Msty', en: 'Msty', type: 'local', cat: '客户端',
    pitch: '把本地模型和云端 API 放在同一个界面，还带知识库。', scene: '想离线为主，偶尔也用云端大模型。',
    url: 'https://msty.app', fee: '免费+付费', open: '闭源', region: '国际', lang: '英文',
    tags: ['客户端', '离线', '知识库'], verified: '2026-12' },

  { id: 'oobabooga', name: 'Text Generation WebUI', en: 'oobabooga', type: 'local', cat: '客户端',
    pitch: '老牌的本地模型网页界面，功能全、扩展多。', scene: '愿意折腾参数，想试各种加载器和量化格式。',
    url: 'https://github.com/oobabooga/text-generation-webui', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['界面', '开源', '进阶'], verified: '2026-12' },

  /* ================= 本地部署 · 运行与推理引擎（8） ================= */
  { id: 'ollama', name: 'Ollama', en: 'Ollama', type: 'local', cat: '运行与推理引擎',
    pitch: '一条命令下载并运行模型，本地部署的事实标准。', scene: '想在自己电脑上跑一个模型，从它开始。',
    url: 'https://ollama.com', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['命令行', '一键', '跨平台'], verified: '2026-12', why: '本地运行最省事的入口。' },

  { id: 'llamacpp', name: 'llama.cpp', en: 'llama.cpp', type: 'local', cat: '运行与推理引擎',
    pitch: '最底层的高性能推理引擎，很多本地工具都建在它上面。', scene: '要自己编译、定制或嵌进别的程序。',
    url: 'https://github.com/ggml-org/llama.cpp', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['引擎', '底层', '开发者'], verified: '2026-12', why: '本地推理生态的地基。' },

  { id: 'vllm', name: 'vLLM', en: 'vLLM', type: 'local', cat: '运行与推理引擎',
    pitch: '服务器端批量部署的标准方案，要显卡、要 Linux。', scene: '给团队搭一个多人共用的模型服务。',
    url: 'https://vllm.ai', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['服务器', '显卡', '批量'], verified: '2026-12' },

  { id: 'sglang', name: 'SGLang', en: 'SGLang', type: 'local', cat: '运行与推理引擎',
    pitch: '高性能推理框架，吞吐高，很多模型团队的生产选择。', scene: '要把开源模型跑成对外的稳定服务。',
    url: 'https://github.com/sgl-project/sglang', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['引擎', '服务器', '高性能'], verified: '2026-12' },

  { id: 'lmdeploy', name: 'LMDeploy', en: 'LMDeploy', type: 'local', cat: '运行与推理引擎',
    pitch: '上海 AI 实验室的推理部署工具，中文文档友好。', scene: '国内团队想部署开源模型，不希望全英文文档。',
    url: 'https://github.com/InternLM/lmdeploy', fee: '免费', open: '开源', region: '国内', lang: '中文/英文',
    tags: ['引擎', '部署', '国内'], verified: '2026-12' },

  { id: 'xinference', name: 'Xinference', en: 'Xinference', type: 'local', cat: '运行与推理引擎',
    pitch: '一个平台统一调度多种模型，支持本地和分布式。', scene: '机器多、模型杂，想统一管起来。',
    url: 'https://github.com/xorbitsai/inference', fee: '免费', open: '开源', region: '国内', lang: '中文/英文',
    tags: ['引擎', '多模型', '服务'], verified: '2026-12' },

  { id: 'localai', name: 'LocalAI', en: 'LocalAI', type: 'local', cat: '运行与推理引擎',
    pitch: '兼容 OpenAI 接口的本地推理服务，替换 API 不用改代码。', scene: '已有程序在调 OpenAI，想换成自家本地模型。',
    url: 'https://localai.io', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['引擎', '兼容', '离线'], verified: '2026-12' },

  { id: 'mlx', name: 'MLX', en: 'MLX', type: 'local', cat: '运行与推理引擎',
    pitch: '苹果为自家芯片做的机器学习框架，Mac 上跑模型效率高。', scene: '用 Mac，想让本地模型跑得更快更省电。',
    url: 'https://github.com/ml-explore/mlx', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['苹果', 'Mac', '芯片'], verified: '2026-12' },

  /* ================= 本地部署 · 界面与知识库（4） ================= */
  { id: 'openwebui', name: 'Open WebUI', en: 'Open WebUI', type: 'local', cat: '界面与知识库',
    pitch: '给本地模型套一个好看的网页界面，支持多用户和知识库。', scene: '想让局域网里几个人共用一套本地模型。',
    url: 'https://openwebui.com', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['网页界面', '多用户', '知识库'], verified: '2026-12' },

  { id: 'anythingllm', name: 'AnythingLLM', en: 'AnythingLLM', type: 'local', cat: '界面与知识库',
    pitch: '把本地文档喂给本地模型，做一个断网的私人知识库。', scene: '资料涉密，绝不能上传到云端。',
    url: 'https://anythingllm.com', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['知识库', '文档', '离线'], verified: '2026-12' },

  { id: 'librechat', name: 'LibreChat', en: 'LibreChat', type: 'local', cat: '界面与知识库',
    pitch: '开源的 ChatGPT 式界面，支持多模型切换和多人使用。', scene: '团队想自己搭一个统一入口，接不同模型。',
    url: 'https://www.librechat.ai', fee: '免费', open: '开源', region: '国际', lang: '英文',
    tags: ['界面', '多用户', '开源'], verified: '2026-12' },

  { id: 'khoj', name: 'Khoj', en: 'Khoj', type: 'local', cat: '界面与知识库',
    pitch: '个人 AI 知识库与搜索，能把你的笔记、文档接进来。', scene: '想给自己建一个随时能问的私人资料库。',
    url: 'https://khoj.dev', fee: '免费+付费', open: '开源', region: '国际', lang: '英文',
    tags: ['知识库', '搜索', '个人'], verified: '2026-12' }
];

/* ---------- 资讯见 js/news.js（由 scripts/update-news.mjs 自动生成） ---------- */

/* ---------- 教程（编辑部整理的操作手册：步骤 + 可复制内容 + 文档 / 视频） ---------- */
const TUTORIALS = [
  { id: 't1', no: '01', title: 'AI 入门：从零开始认识人工智能', minutes: 40, level: '入门', updated: '2026-12-22', cover: 'tutorial-1.v2.webp',
    summary: '不需要任何技术背景。先搞清楚大模型到底是什么、擅长什么、什么时候会骗你，再动手完成第一件真实的小事。',
    audience: '第一次接触 AI，想建立正确预期的人。',
    prep: '一个能上网的浏览器，任意一个对话助手账号（豆包、DeepSeek、Kimi 均可），再加一件你手上真实的小事用来练手。',
    outcome: '能判断一个回答靠不靠谱，独立完成一件小事，并写出第一条可用的提示。',
    tools: ['doubao', 'deepseek', 'kimi'],
    steps: [
      { h: '先建立正确的第一印象：它在做什么',
        p: ['大模型做的事只有一件：根据你给的内容，预测接下来最可能出现的文字。它读过海量文本，所以能写、能总结、能翻译；但它并不知道什么叫「事实」，只知道「什么话接在后面最像样」。',
          '这解释了你会马上遇到的两件事：为什么它有时答得惊人地好（常见问题、常见答法），为什么它会一本正经地编（冷门问题，它按「像样」往下接）。记住这个底层机制，后面的技巧都是它的推论。'],
        list: ['擅长：改写、总结、翻译、列提纲、换个说法解释概念、生成初稿', '不擅长：精确计算、不联网时的最新事实、冷门细节、替你承担责任'],
        check: '你能用自己的话向同事解释「为什么 AI 会编造」。' },
      { h: '打开一个助手，问出第一个真正的问题',
        p: ['注册并打开任意一个助手，不要只输入「你好」，直接拿一件手头的事来问。对比下面两种问法，感受差别：'],
        code: [{ label: '模糊的问法', text: '帮我写一个通知' }, { label: '具体一点的问法', text: `帮我写一个部门内部通知，主题是周五下午 2 点消防演练，要求大家提前 10 分钟到楼下集合，语气正式、不超过 150 字。` }],
        tip: 'AI 不会读心。它给你的平庸答案，通常是因为你给的信息只够做出平庸答案。',
        check: '你得到了一个改一两个词就能用的结果，而不是一段需要重写的空话。' },
      { h: '验证它有没有在编：三步交叉核对',
        p: ['遇到带数字、人名、日期、政策、链接的回答，把它当成「实习生交的初稿」，而不是「查到的答案」。做三件事：'],
        list: ['追问出处：「上面这几点分别来自哪里？给出可查的来源。」', '找反例：「这个结论有哪些反例或不成立的情况？」', '用搜索复核：拿关键句去搜索引擎或开启联网搜索的助手核对。'],
        p2: ['有一个很实用的判断：回答越具体（精确到小数、精确到某条规定第几款），越要核对。如果它给不出出处、或出处本身是编的，这几条信息就不要用。'],
        tip: '打开助手的「联网搜索」再问同样的问题，它会先查再答，事实类问题的出错率会明显下降。',
        check: '你能指出至少一个「它说得很确定但没有依据」的句子。' },
      { h: '三个不改工具就能用的习惯',
        p: ['不用学任何技巧，先在每次提问时做到这三点：'],
        list: ['给背景：告诉它你是谁、给谁看、要什么用', '给格式：多少字、分几段、要不要表格或列表', '给例子：贴一段你认可的范文，让它照着写'],
        p2: ['这三条对应「好提示的四个部分」里的角色、约束和示例，下一课会系统练。'],
        check: '你之后的每一次提问，都至少带上了「背景 + 格式」两样。' },
      { h: '把它放进一件真实的小事里',
        p: ['挑一件你每周都会做、但不算重要的事：整理会议纪要、把口语改写成邮件、给孩子出十道口算题都行。全程只用这一个 AI 完成，并记录：哪一步一次就对了，哪一步改了三遍还不行。',
          '这份记录比看十篇教程有用。你会在半小时内亲眼看到它的边界在哪里。'],
        check: '你完成了一件真实的小事，并写下了至少一条「它做不好」的观察。' },
      { h: '分清「问一句」和「交给它做」',
        p: ['对话助手适合问一句、拿一段回答；需要查资料、调用工具、按流程做完多半再交付的，那类工具叫 Agent（智能体），第 4 课会带你搭一个。现在只需要知道：两者不是谁替代谁，看你的任务是一次问答，还是一段流程。'],
        tip: '不急着装一堆工具。一个主助手用熟，比五个助手都用不熟强。',
        check: '你能说出今天学到的三种做法，以及明天的第一件事是什么。' }
    ],
    pitfalls: [
      '把 AI 当搜索引擎用：搜索给你链接让你自己看，AI 给你一段整合好的话。要事实就开联网搜索，并核对来源。',
      '一次给一个太大的任务：「写一份年度总结」不如「先列 5 个章节提纲，我确认后再逐节写」。',
      '把同一个问题重复问十遍期待不同答案：改提示词比反复重试更快。',
      '在对话里放隐私和公司密文：公共对话产品默认可能用你的数据改进服务，敏感内容先删名去号。'
    ],
    docs: [
      { label: '提示工程指南（中文版）', url: 'https://www.promptingguide.ai/zh' },
      { label: '豆包', url: 'https://www.doubao.com/' },
      { label: 'DeepSeek 官网', url: 'https://www.deepseek.com/' }
    ],
    videos: [],
    videoSearch: 'AI 零基础入门 豆包 DeepSeek 使用教程' },

  { id: 't2', no: '02', title: '本地部署大模型：Ollama 上手', minutes: 30, level: '基础', updated: '2026-12-22', cover: 'tutorial-2.v2.webp',
    summary: '用 Ollama 在自己电脑上跑一个模型，断网也能对话，数据不出门。每一步都有命令，照抄就能跑通。',
    audience: '在意隐私，或者单纯想不花调用费的人。',
    prep: '8GB 以上内存的电脑（16GB 更从容），预留约 5GB 磁盘空间；不需要独立显卡也能跑小模型。',
    outcome: '在本机跑起一个可用的模型，配上网页界面，并知道内存不够时该换什么参数。',
    tools: ['ollama', 'cherry', 'openwebui', 'lmstudio'],
    steps: [
      { h: '先看电脑够不够跑，再选模型大小',
        p: ['本地能不能跑，主要看内存（Mac 的统一内存也算内存，有独显的 Windows 还看显存）。先按下面这把尺子选一个模型名，再动手安装：'],
        list: ['8GB 内存：选 3B–4B 的 4 位量化模型，如 gemma3:4b、qwen2.5:3b', '16GB 内存：7B–8B 的 4 位量化模型，如 qwen2.5:7b、qwen3:8b、llama3.1:8b', '32GB 以上内存或 12GB 以上显存：可以试 14B–32B 级别的模型'],
        p2: ['「4 位量化」指把模型参数压到 4 比特存储，体积和内存占用降到约四分之一，代价是复杂推理略差。对日常问答、总结、改写，这个损失通常可以接受。'],
        tip: '先别被「满血版」带偏：7B 模型和你手机上的云端助手不是一个量级，本地部署买的是隐私和离线，不是最强能力。',
        check: '你按自己电脑的内存，选定了一个模型名（例如 qwen2.5:7b）。' },
      { h: '安装 Ollama',
        p: ['打开 ollama.com，按你的系统下载安装包：Windows 双击安装，macOS 拖进应用程序，Linux 用下面这条命令。装完在终端里验证：'],
        code: [{ label: 'Linux 终端', text: 'curl -fsSL https://ollama.com/install.sh | sh' }, { label: '验证安装（Windows 在 PowerShell 或 CMD，macOS / Linux 在终端）', text: 'ollama --version' }],
        p2: ['看到版本号就说明装好了。安装后 Ollama 会作为后台服务常驻，默认监听本机 11434 端口。'],
        tip: 'Windows 上 Ollama 图标在右下角托盘；退出托盘会停掉服务，后面的命令就会连不上，这是新手最常遇到的「假故障」。',
        check: '终端里执行 ollama --version 输出版本号。' },
      { h: '拉取并运行第一个模型',
        p: ['在终端里用 ollama run 加模型名。第一次会自动下载（几 GB，取决于网速），下载完直接进入对话界面，输入问题回车即可。'],
        code: [{ label: '拉取并启动模型', text: 'ollama run qwen2.5:7b' }, { label: '对话里试一句', text: '用三句话解释什么是 token。' }, { label: '退出对话（不删除模型）', text: '/bye' }, { label: '常用的管理命令', text: 'ollama pull qwen2.5:7b\nollama list\nollama rm qwen2.5:7b' }],
        p2: ['ollama pull 只下载不启动，ollama list 看本机有哪些模型，ollama rm 删掉不用的模型腾空间。'],
        check: '模型能正常回答你的第一句话，ollama list 里能看到它。' },
      { h: '给本地模型配一个网页界面',
        p: ['终端对话能证明跑通了，但日常用不方便。装一个图形界面，把本地模型当成网页版助手来用：Cherry Studio（桌面客户端，配置最简单，推荐先试）或 Open WebUI（浏览器访问，功能全）。',
          '以 Cherry Studio 为例：安装后打开「设置 → 模型服务」，添加 Ollama，地址填 http://localhost:11434，点「管理」把已下载的模型添加进来，然后新建对话选中它即可。Open WebUI 需要 Docker，装好后浏览器打开 localhost:3000，首次注册的账号就是管理员。'],
        tip: '你的对话记录和数据都留在本机，这正是本地部署的意义。但界面本身不加密硬盘，多人共用一台电脑时注意账号。',
        check: '你在网页或客户端界面里选到本地模型，并完成了一次对话。' },
      { h: '用 API 方式调用它（为第 6 课做准备）',
        p: ['Ollama 自带一个兼容 OpenAI 格式的接口，地址是 http://localhost:11434/v1。任何支持自定义 base_url 的软件都能接上它，包括客户端、插件和脚本。'],
        code: [{ label: 'macOS / Linux 终端（Windows 用 PowerShell 的 curl.exe 或 Git Bash）', text: `curl http://localhost:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"qwen2.5:7b","messages":[{"role":"user","content":"你好"}]}'` }],
        p2: ['能返回 JSON 里的回复内容，就说明接口通了。'],
        tip: '在别的软件里配置「OpenAI 兼容接口」时，API Key 随便填一个非空字符串即可，本地服务不校验它。',
        check: 'curl 或客户端里返回了 JSON 格式的模型回复。' },
      { h: '内存不够或速度太慢怎么办',
        p: ['按下面的顺序排查，多数情况不用升级硬件：'],
        list: ['换更小的模型：3B–4B 量化版比 8B 省一半以上内存，日常问答够用', '关掉其他占内存的程序：浏览器标签页是隐形的内存大户', '检查是否在用 GPU：执行 ollama ps，PROCESSOR 列显示 100% GPU 才是在用显卡，显示 CPU 说明没用上或显存不够', '调小上下文：一次贴几千字会明显吃内存，长文档改成分段处理', '仍然不行：换云端 API（第 6 课），按量付费，本地只留作离线备用'],
        code: [{ label: '查看正在运行的模型与占用情况', text: 'ollama ps' }],
        check: '你知道自己的机器该用多大的模型，以及变慢时先查哪一项。' },
      { h: '把模型文件挪出系统盘（可选）',
        p: ['模型默认放在系统盘用户目录下，几个模型就能吃掉几十 GB。设置环境变量 OLLAMA_MODELS 指向别的盘，再把已有的模型目录复制过去即可；也可以直接重新 ollama pull。'],
        code: [{ label: 'Windows（PowerShell，临时生效）', text: '$env:OLLAMA_MODELS="D:\\ollama\\models"' }, { label: 'macOS / Linux', text: 'export OLLAMA_MODELS=/data/ollama/models' }],
        tip: '路径不要带中文和空格；改完重启 Ollama 生效，再用 ollama list 确认模型还在。',
        check: '新建的模型下载到了新位置，旧模型仍然可用。' }
    ],
    pitfalls: [
      '以为本地模型能替代云端助手：7B 级模型适合总结、改写、问答，复杂推理和长文写作仍建议交给云端大模型。',
      '只看参数量不看量化：同叫 7B，Q4 量化和 FP16 的内存占用差近 4 倍。',
      '把 Ollama 当网站关掉：托盘退出后 11434 端口不通，所有依赖它的软件一起失灵。',
      '在公共电脑上用本地模型处理敏感文档却不设账号：隐私靠的是设备与账号管理，不是「本地」两个字。'
    ],
    docs: [
      { label: 'Ollama 模型库（看有哪些模型可拉）', url: 'https://ollama.com/library' },
      { label: 'Open WebUI 文档', url: 'https://docs.openwebui.com/' },
      { label: 'Cherry Studio 文档', url: 'https://docs.cherry-ai.com/' }
    ],
    videos: [
      { label: 'Windows 下载、安装 Ollama，本地部署大模型', url: 'https://www.bilibili.com/video/BV1yBMm6cEzu', src: 'B站', meta: '2026-08' },
      { label: 'Ollama 从安装到微调，含 Open WebUI 配置', url: 'https://www.bilibili.com/video/BV1Kz421h7Jk', src: 'B站', meta: '2024-06' }
    ],
    videoSearch: 'Ollama 本地部署 教程' },

  { id: 't3', no: '03', title: '提示词工程：让 AI 更懂你', minutes: 25, level: '入门', updated: '2026-12-22', cover: 'tutorial-3.v2.webp',
    summary: '少说「帮我写点东西」。用角色、目标、约束和示例把需求说清楚，附 6 个可以直接抄的模板。',
    audience: '已经在用 AI，但结果总差一口气的人。',
    prep: '选一个常用助手，准备一段你最近写得不满意的话，或一次不满意的输出。',
    outcome: '能把模糊需求改写成带角色、目标、约束和示例的提示，并沉淀出自己的提示词模板库。',
    tools: ['deepseek', 'doubao', 'kimi'],
    steps: [
      { h: '先看一个反面例子改到正面',
        p: ['把「帮我写点东西」类需求，换成「角色 + 目标 + 约束 + 示例」的结构。四样不必全用，但缺一样，模型就多猜一样。'],
        code: [{ label: '改之前（模糊）', text: '帮我写个请假条' }, { label: '改之后（清楚）', text: `你是一名在互联网公司工作的产品经理，需要向直属领导请一天事假，时间是周五，原因是带孩子体检。\n请写一封发给领导的请假消息：语气礼貌但不卑微，说明周五的工作已交接给同事小王，200 字以内。\n参考风格：简洁、直接，不写「万分感谢」之类的套话。` }],
        p2: ['看差别在哪：改后的提示里，模型知道「你是谁、写给谁、为什么、有什么限制、要什么风格」。每一句话，都在删掉一种它可能猜错的方向。'],
        check: '你能按「角色 + 目标 + 约束 + 示例」的结构，重写一条你最近发过的提示。' },
      { h: '用「角色 + 任务 + 约束 + 输出格式」搭骨架',
        p: ['这个骨架几乎适用于所有任务：角色确定视角和用词，任务说清要做什么，约束划边界，输出格式让结果能直接用。'],
        code: [{ label: '通用骨架', text: '角色：你是一名（行业 / 岗位），服务对象是（谁）。\n任务：请（做什么），用于（场景）。\n约束：字数不超过（N），不要出现（禁用词 / 空话），必须包含（要点）。\n输出格式：（分点 / 表格 / JSON / 一段话），用（语言 / 语气）。' }],
        tip: '角色不是越夸张越好。「资深 HR」比「世界顶级 HR 专家」更稳，夸张头衔对结果没有帮助。',
        check: '你用这个骨架重写了上面的请假条提示，并对比了两次输出的差别。' },
      { h: '给例子：比讲道理更有效',
        p: ['模型最擅长的就是「照着例子来」。当你用语言描述不清想要的风格时，直接给 1–3 个示例，让它按同样的结构和语气产出。'],
        code: [{ label: '少样本示例', text: `请把下面的口语改成一句简洁的标题，风格参考这两个例子：\n例 1：口语「昨天我们上线了个新功能，用户可以批量导出表格了」\n    → 标题「批量导出表格上线」\n例 2：口语「周末服务器挂了两个小时，现在已经修好了」\n    → 标题「服务已恢复」\n现在改写：口语「下周三下午公司要停电检修，办公区不能待人，改在家办公」` }],
        p2: ['示例的作用是「对齐」而不是「教知识」，所以例子要选和你这次输出形态相近的。'],
        check: '你给了至少一个正确示例，AI 的输出结构明显贴近它。' },
      { h: '让 AI 先问你，再回答',
        p: ['当你自己都没想清楚要什么时，别硬憋提示词。加一句：「在你开始之前，先问我 3–5 个能帮你明确需求的问题，等我回答后再动手。」它问完你再答，结果常常好过一个「完美」的提示。'],
        code: [{ label: '让 AI 先反问', text: `我下周要做一次 15 分钟的部门内分享，主题还没定。\n先不要给我方案。请先问我 5 个问题，帮我理清这次分享的目的和受众；我回答后你再给出大纲。` }],
        tip: '回答它的问题时，不知道就说「不确定，你按最常见的情况假设」，不要卡住。',
        check: 'AI 先提出了澄清问题，你回答后得到的方案更贴近你的实际场景。' },
      { h: '把输出变成能直接用的东西',
        p: ['很多时候 AI 的回答「差不多能用」但还得手工搬运。在提示词末尾明确要格式：分点、表格、Markdown、JSON，或者加一句「只输出正文不要解释」。'],
        code: [{ label: '指定格式', text: `把下面这段会议记录整理成表格，列：议题 / 结论 / 负责人 / 截止时间。\n只输出表格，不要前后说明。\n（粘贴会议记录）` }],
        check: 'AI 的输出你可以直接复制进文档或表格，不再手工重排。' },
      { h: '不满意时，改提示而不是重复抽卡',
        p: ['拿到结果先问自己三个问题：是信息不够（缺背景、缺例子），是方向不对（换角色、换角度），还是格式不对（指定结构）？只改一个问题，再生成一次，对比两次的差别。如果同一个问题重试三次仍不对，大概率是指令本身有歧义，换一种说法或直接给示例。'],
        list: ['信息不够 → 补背景、补材料、补示例', '方向不对 → 换角色，或明确「不要写成……，要写成……」', '格式不对 → 给一个输出样例', '太长或太短 → 给硬性字数，并说清删什么、留什么'],
        check: '你至少定位过一次「问题出在提示而不是模型」，并验证改完就对了。' },
      { h: '沉淀你自己的提示词库',
        p: ['把验证好用的提示存成模板，用【】标出每次要换的部分：周报模板、文案改写模板、会议纪要模板。下次只替换方括号里的内容，质量才稳定。'],
        code: [{ label: '模板示例（周报）', text: `你是一名【岗位】。根据我下面列的本周工作要点，写一份写给【领导 / 团队】的周报。\n结构：本周完成（3–5 条，每条带结果或数据）/ 进行中 / 风险与需要支持 / 下周计划。\n要求：每条不超过 40 字，不写「继续推进」这类没有信息量的话。\n我的要点：【粘贴】` }],
        check: '你至少存下了 3 个带【】占位符的模板，并复用过一次。' }
    ],
    pitfalls: [
      '在提示里堆叠「你是一位世界顶级的……」：头衔不提升能力，只会多占上下文。',
      '把「不要……」写得比「要……」还多：模型对否定式不敏感，尽量直接说你想让它做什么。',
      '一次塞太多任务：写文章、做表、配图放一句话里，哪样都做不好；拆成多轮。',
      '把一次好结果当成偶然：没有记录提示词，下次还得重来。'
    ],
    docs: [
      { label: '提示工程指南（中文版）', url: 'https://www.promptingguide.ai/zh' },
      { label: 'OpenAI 官方提示指南（英文）', url: 'https://platform.openai.com/docs/guides/prompt-engineering' },
      { label: 'Learn Prompting 中文', url: 'https://learnprompting.org/zh-Hans' }
    ],
    videos: [
      { label: '吴恩达 × OpenAI《ChatGPT 提示工程》中文版', url: 'https://www.bilibili.com/video/BV1Bo4y1A7FU', src: 'B站', meta: '系统课 · 中文字幕' }
    ],
    videoSearch: '提示词 教程 零基础' },

  { id: 't4', no: '04', title: '搭建你的第一个 AI Agent', minutes: 45, level: '进阶', updated: '2026-12-22', cover: 'tutorial-4.v2.webp',
    summary: '不写代码，用扣子把一个重复任务拆成流程，让 AI 自己跑完。从选任务到发布，手把手走一遍。',
    audience: '有明确重复工作，想交给机器的人。',
    prep: '注册扣子账号，并想清楚一件每周都会重复做的小事。',
    outcome: '做出一个能自动收集信息、整理并输出的简单智能体，并知道如何测试它不会胡说。',
    tools: ['coze', 'dify', 'n8n', 'fastgpt'],
    steps: [
      { h: '先选任务：什么值得交给 Agent',
        p: ['不是所有事都适合智能体。判断标准三条：重复发生（每周至少一次）、流程固定（有先后顺序）、输入输出能描述清楚。比如「每周一早上收集 5 个竞品账号的新内容，整理成一份摘要发到群里」。',
          '反面例子：「帮我把公司品牌做起来」——目标太大、步骤不固定、需要判断的事太多，人和 Agent 都做不好。'],
        list: ['适合：信息收集 + 整理、固定格式的客服问答、按模板生成周报、定时提醒 + 汇总', '不适合：需要承担责任的决定、步骤每次都不同的创意工作、需要线下执行的事'],
        check: '你写下一句话描述任务：「每周【时间】把【来源】的【内容】整理成【格式】发给【谁】。」' },
      { h: '创建智能体，先写人设',
        p: ['登录扣子（coze.cn），在「工作空间」里新建智能体：填名称、功能介绍，图标可以自动生成。进入编排页后，左侧是「人设与回复逻辑」，中间是技能配置，右侧是预览与调试。',
          '人设与回复逻辑本质就是一段给大模型看的提示词，按第 3 课的四件套写：角色、任务、约束、输出格式。不知道怎么写，可以先用平台的「自动生成 / 优化」再改。'],
        code: [{ label: '一个能用的最小人设', text: `# 角色\n你是竞品周报助手，负责把每周收集到的竞品动态整理成简报。\n# 任务\n收到一批竞品内容后，按「产品更新 / 价格活动 / 营销动作」分类，每条一句话写清事实。\n# 约束\n只使用我提供的内容，不补充你从别处知道的「事实」；每条不超过 50 字。\n# 输出格式\nMarkdown 列表，最后一行给出「本周值得关注」一条。` }],
        check: '在右侧调试窗问一句，AI 的回答符合你的角色和格式要求。' },
      { h: '把提示词从「聊天」升级到「工作流」',
        p: ['只靠人设，它一次只能回答一件事；要让它按顺序做完，就需要「工作流」：新建工作流，用节点把步骤画出来，开始 → 获取内容（插件 / 网页 / API）→ 大模型处理 → 结束。',
          '把任务拆成步骤时，一个节点只做一件事：收集竞品内容用信息搜索类插件，整理成周报用大模型节点，发到群里用飞书或企业微信类插件。节点之间传递的变量要起清楚的名字（如 articleList、summary）。'],
        check: '工作流里至少有三个节点，点「试运行」能从开始跑到结束，每个节点都有输出。' },
      { h: '接上知识库和工具',
        p: ['如果 Agent 需要回答「我们公司自己的规定 / 产品资料」，就建一个「知识库」：上传 PDF、Word 或网页文本，设置分段方式，等处理完成；然后在智能体的「知识」里引用它，并告诉它优先依据知识库回答。',
          '工具（插件）负责「做」而不只是「说」：查天气、发邮件、搜索网页、生成图片。遇到 Agent 不会的事，先去插件市场搜现成的，别自己从头造。'],
        tip: '知识库不是越多越好。先上传 10–30 份最常用、内容互相不打架的文档，效果最好，也最容易排查。',
        check: '你的 Agent 能回答一个只有知识库里才有的问题，并给出依据。' },
      { h: '测试：先测正常，再专门测「胡说」',
        p: ['在右侧预览里按三类问题各测一遍：'],
        list: ['正常问题：和你平时会问的一样，看回答是否完整、格式对不对', '边界问题：知识库里没有的内容，看它是否会说「没找到」，而不是编一个', '奇怪的输入：要求它忽略设定、输出无关内容，看它是否守住人设'],
        p2: ['发现问题先定位是哪一层：人设没说清（改提示词）、没查资料（补知识库或插件）、流程走错（查工作流节点变量）。'],
        check: '三类测试都通过，特别是「没有依据时承认不知道」。' },
      { h: '发布与迭代',
        p: ['确认没问题后点「发布」，可以发布到扣子商店、飞书、微信公众号等渠道。发布后仍可以回来修改，每次修改都先在工作流里「试运行」再更新。',
          '上线头两周记录每个失败案例：是资料过期，还是指令有漏洞，然后针对性改。Agent 不是做一次就完，是改出来的。'],
        check: '你能通过某个渠道把链接发给同事，对方能正常使用。' },
      { h: '进阶路线：什么时候需要 Dify 或 n8n',
        p: ['扣子适合零代码快速验证。当你需要本地部署、需要把流程接到自己的系统、或者要多个模型混用时，再考虑 Dify（开源、可私有化部署、知识库和 API 强）或 n8n（偏自动化编排，擅长连各种第三方服务）。先把一个能用的小 Agent 跑通，再迁移平台，比一开始就选最复杂的平台更省时间。'],
        check: '你知道自己下一步该继续用扣子，还是该换 Dify / n8n，理由是什么。' }
    ],
    pitfalls: [
      '任务太大：「帮我运营小红书」不是工作流，先从「每周整理 5 条爆款选题」开始。',
      '人设写得像散文：模型记不住，按角色 / 任务 / 约束 / 输出格式分块写。',
      '知识库文档互相矛盾：先合并冲突版本再上传，否则回答会忽左忽右。',
      '不做边界测试就发布：最常见的翻车是它热情洋溢地为不存在的规定编答案。',
      '把 Agent 的回答直接当成已核实的结论转给同事：发布前保留人工抽查环节。'
    ],
    docs: [
      { label: '扣子官网', url: 'https://www.coze.cn/' },
      { label: '扣子官方文档：搭建一个 AI 助手智能体', url: 'https://loop.coze.cn/open/docs/guides/quickstart' },
      { label: 'Dify 文档（中文）', url: 'https://docs.dify.ai/zh-hans' }
    ],
    videos: [
      { label: '黑马程序员：Coze 智能体入门到项目实战', url: 'https://www.bilibili.com/video/BV12omoB4ExF', src: 'B站', meta: '28 集 · 约 5.5 小时 · 2025-12' }
    ],
    videoSearch: '扣子 Coze 智能体 入门 教程' },
  { id: 't5', no: '05', title: 'ComfyUI 入门：AI 绘图进阶', minutes: 50, level: '进阶', updated: '2026-12-22', cover: 'tutorial-5.v2.webp',
    summary: '从节点工作流开始理解 AI 绘图：安装、跑通默认文生图、读懂采样参数、用 LoRA 控风格，最后把流程存成模板。',
    audience: '不满足于「输入一句话」，想精确控制画面的创作者。',
    prep: '支持 CUDA 的显卡或 Apple Silicon Mac，按官方指南装好 ComfyUI。',
    outcome: '能独立改节点工作流，理解每个核心参数在控制什么，稳定复现同一套出图风格。',
    tools: ['comfyui', 'liblib', 'civitai', 'jimeng'],
    steps: [
      { h: '先看显卡，再决定装哪个版本',
        p: ['ComfyUI 的安装包和模型都分 CUDA 版本，选错不是慢，而是直接启动失败。Windows 先看显卡驱动支持的 CUDA 版本，再选对应版本的便携包或整合包；macOS 用 Apple Silicon 版。',
          '主流两条安装路径：官方 ComfyUI Desktop 桌面版（省事，适合新手）和 GitHub 源码 / 整合包（可控，适合折腾）。显存 8GB 以下建议加启动参数 --lowvram，把部分模型放到内存里。'],
        code: [{ label: 'Windows：查看显卡与驱动支持的 CUDA 版本（命令提示符）', text: 'nvidia-smi' }],
        tip: '不是 N 卡也能学：Apple Silicon 的 Mac 可以直接跑；纯 CPU 能启动但出图很慢，适合先熟悉界面。',
        check: '能打开 http://127.0.0.1:8188，看到工作区。' },
      { h: '认识界面：节点、连线、队列',
        p: ['ComfyUI 和普通绘图软件最大的不同：它不给你一堆输入框，而是让你把「流程」画出来。每个方块叫节点（Node），连线代表数据流向：左边是输入，右边是输出。',
          '最常点的是「Queue（添加提示词队列）」执行一次。右键空白处可以「Add Node」加节点，双击画布可以搜索节点名。'],
        tip: '先别装插件，也别导别人的复杂工作流。用默认工作流理解每个节点在干什么，再谈扩展。',
        check: '你能说出画布上每个节点大概负责哪一步，并找到「Queue」按钮。' },
      { h: '跑通默认文生图：五个核心节点',
        p: ['默认工作流里有五个每次都要打交道的节点，按数据流顺序是：'],
        list: ['Load Checkpoint：加载主模型，决定画风和能力', 'CLIP Text Encode（Positive / Negative）：正向提示词和负向提示词', 'Empty Latent Image：决定图片宽高和批次', 'KSampler：采样器，决定步数、CFG、采样算法和随机种子', 'VAE Decode + Save Image：把潜空间结果解码成图片并保存'],
        p2: ['第一次先只改提示词和种子，点 Queue Prompt。出图后对比不同 seed 的结果，理解「种子决定构图起点」。'],
        check: '你能用默认工作流生成一张 1024×1024 的图，并在输出目录里找到它。' },
      { h: '搞懂 KSampler 的四个参数',
        p: ['steps（步数）越高细节越多但越慢，20–30 步是常用区间；cfg 控制「听提示词的程度」，7 左右较均衡，太高会僵硬；sampler 与 scheduler 决定采样方式和噪声调度，先固定一组好用的；denoise（降噪强度）只在图生图和重绘时有用，越大改得越多。'],
        code: [{ label: '常见的参数起步组合', text: 'steps: 25\ncfg: 7\nsampler: dpmpp_2m\nscheduler: karras\nseed: 任意整数，想复现就固定它' }],
        tip: '遇到出图发灰、糊、结构崩，先调步数和采样器，再换模型。不要同时改三个变量，否则你不知道是谁起了作用。',
        check: '你只改一个参数（比如 steps 从 15 到 30），能说出画面哪里变了。' },
      { h: '用 LoRA 控制风格，并学会叠加',
        p: ['LoRA 是插在主模型上的小补丁，用来加一种画风、一个角色或一种构图。在画布上添加 LoraLoader 节点，把它接在 Load Checkpoint 和 CLIP Text Encode 之间，填 LoRA 名称和权重（0.6–0.8 是常用区间）。',
          '多个 LoRA 叠加时，把总权重控制在合理范围，否则画面会「过拟合」变得油腻或崩坏。不同底座（SD1.5 / SDXL / Flux）的 LoRA 不能混用，下载时先看清底座版本。'],
        check: '你成功加载了一个 LoRA，并用它生成了风格明显不同的一组图。' },
      { h: '把一套流程保存成模板，下次复用',
        p: ['调好节点、参数和提示词后，用工作流菜单「Save」把整个画布保存成 JSON 文件。下次直接拖进来就能继续用，也可以发给同事共享。配合 ComfyUI Manager 安装缺失的自定义节点，导入别人的工作流时会提示补依赖。',
          '更稳的做法：把常用参数（步数、尺寸、采样器、LoRA 权重）统一固定，提示词另存一份清单。这样每次只改内容，风格保持一致。'],
        check: '你有一份属于自己的工作流 JSON，重新导入后能直接生成同风格的图。' },
      { h: '没有显卡，也想先学',
        p: ['可以先用在线平台（如 LiblibAI、即梦）或云端 ComfyUI 体验节点式出图，等确认自己会长期用，再考虑升级硬件。云端按次收费，本地是一次性投入，是否值得取决于你的出图量和隐私要求。'],
        check: '你算过一笔账：每月出图量 × 云端单价，对比本地硬件和电费，得出自己的选择。' }
    ],
    pitfalls: [
      '一上来就导入几十个节点的工作流：不知道每个节点干什么，出问题无从排查。',
      '模型放错目录：Checkpoint 放 models/checkpoints，LoRA 放 models/loras，节点报红多半是路径或文件名不对。',
      '混用底座版本：SD1.5 的 LoRA 配 SDXL 主模型，出来的就是糊的。',
      '把 seed 当唯一变量：每次只改一个参数，才知道哪个改动起了作用。',
      '忽略显存：8GB 以下显存跑大分辨率，要先降低尺寸或用 lowvram 启动参数。'
    ],
    docs: [
      { label: 'ComfyUI GitHub（安装与更新说明）', url: 'https://github.com/comfyanonymous/ComfyUI' },
      { label: 'ComfyUI 官方文档', url: 'https://docs.comfy.org/' },
      { label: 'ComfyUI Manager（插件与依赖管理）', url: 'https://github.com/ltdrdata/ComfyUI-Manager' }
    ],
    videos: [
      { label: '2026 最全 ComfyUI 教程：零基础到精通', url: 'https://www.bilibili.com/video/BV197jc6qEDA', src: 'B站', meta: '2026-06' },
      { label: 'ComfyUI 零基础教学（9 集）', url: 'https://www.bilibili.com/video/BV1d1421r72M', src: 'B站', meta: '2024-06' }
    ],
    videoSearch: 'ComfyUI 入门 工作流 教程' },

  { id: 't6', no: '06', title: '用 API 调用大模型：从第一个 Key 开始', minutes: 35, level: '进阶', updated: '2026-12-22', cover: 'tutorial-1.v2.webp',
    summary: '申请一个 Key，用几行代码把模型接进自己的脚本或小工具。含 curl、Python 脚本、流式输出和查错表。',
    audience: '会一点编程，想把 AI 接进工作流的人。',
    prep: '任意一个支持 API 的模型平台账号（如硅基流动、DeepSeek 开放平台），以及能运行 Python 或 Node.js 的环境。',
    outcome: '申请到 Key 并安全保存，用一次请求拿到模型回复，看懂 token 计费，能给自己的小页面接上对话。',
    tools: ['deepseekapi', 'siliconflow', 'openrouter', 'bailian'],
    steps: [
      { h: '先选平台：官方还是聚合平台',
        p: ['官方平台（DeepSeek 开放平台等）只卖自家模型，价格稳、文档全；聚合平台（硅基流动、OpenRouter 等）一个 Key 能调很多家模型，方便对比和切换。新手建议从有免费额度的平台开始。'],
        list: ['DeepSeek 开放平台：官方 Key，支持 deepseek-chat 等模型，价格透明', '硅基流动 SiliconFlow：聚合多家开源模型，注册有赠送额度，接口兼容 OpenAI', '阿里云百炼 / 火山方舟：企业级，带免费 token 额度，适合之后接业务'],
        check: '你选好了一个平台并完成注册，进到控制台能看到「API Key」入口。' },
      { h: '申请 API Key，并把它藏好',
        p: ['在平台控制台创建 API Key，复制下来。它是一串 sk- 开头的字符串，等同于你的账号密码，泄露后别人可以用你的额度。'],
        list: ['不要把 Key 写进前端代码、截图或聊天记录', '本地测试放环境变量，不要直接写在源码里', '一旦怀疑泄露，立即到控制台吊销并新建', '给不同项目建不同 Key，便于限额和排查'],
        code: [{ label: '设置环境变量（Windows PowerShell）', text: '$env:DEEPSEEK_API_KEY="sk-你的密钥"' }, { label: '设置环境变量（macOS / Linux）', text: 'export DEEPSEEK_API_KEY="sk-你的密钥"' }],
        check: 'Key 存在环境变量里，代码里不出现明文。' },
      { h: '用 curl 发第一个请求',
        p: ['不用装任何 SDK，先看一次请求长什么样。所有对话接口的格式基本一致：发 URL、带 Authorization 头、body 里给模型名和 messages 数组。'],
        code: [{ label: 'curl 示例（DeepSeek）', text: `curl https://api.deepseek.com/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \\\n  -d '{"model":"deepseek-chat","messages":[{"role":"user","content":"用一句话解释什么是 token"}]}'` }],
        p2: ['返回是一段 JSON，模型回复在 choices[0].message.content 里。换成聚合平台，只需把 URL 换成 https://api.siliconflow.cn/v1/chat/completions，模型名换成平台上的完整名称（如 Qwen/Qwen2.5-7B-Instruct）。'],
        tip: '返回 401 先检查 Key 是否正确、有没有多余空格；返回 402 / 429 通常是余额不足或触发限流。',
        check: '你在终端拿到了模型回复的 JSON。' },
      { h: '用 Python 跑通第一个脚本',
        p: ['几乎所有平台都兼容 OpenAI 的 SDK 格式，装一个 openai 包就能调不同平台，只需要换 base_url、api_key 和 model。'],
        code: [{ label: '安装依赖', text: 'pip install openai' }, { label: 'chat.py', text: `import os\nfrom openai import OpenAI\n\nclient = OpenAI(\n    api_key=os.environ["DEEPSEEK_API_KEY"],\n    base_url="https://api.deepseek.com",\n)\n\nresp = client.chat.completions.create(\n    model="deepseek-chat",\n    messages=[\n        {"role": "system", "content": "你是一名简洁的中文助手。"},\n        {"role": "user", "content": "把这句口语改成正式邮件开头：老板，那个表格我下午发你。"},\n    ],\n)\nprint(resp.choices[0].message.content)\nprint("tokens:", resp.usage.total_tokens)` }],
        p2: ['运行 python chat.py，看到回复和 token 用量就通了。换成硅基流动只需把 base_url 改为 https://api.siliconflow.cn/v1、model 换成对应模型名。'],
        check: '脚本能稳定运行并打印出回复和 token 数。' },
      { h: '控制成本：读懂 token、温度与流式输出',
        p: ['计费按 token 算，输入和输出分别计价。中文大约 1 个汉字 ≈ 1–1.5 个 token，长文档和长对话最费钱。控制成本的三个办法：缩短 system 提示、只贴必要上下文、设置 max_tokens 上限。',
          'temperature 控制随机性：写代码和事实问答用 0.2–0.4，创意文案用 0.7–1.0。想让结果像打字一样逐步出现，加 stream=True 并逐块读取。'],
        code: [{ label: '流式输出（节选）', text: `stream = client.chat.completions.create(\n    model="deepseek-chat",\n    messages=[{"role": "user", "content": "写一首关于春天的五言绝句"}],\n    stream=True,\n)\nfor chunk in stream:\n    print(chunk.choices[0].delta.content or "", end="")` }],
        tip: '先在平台控制台看免费额度有多少、什么时候过期；做批量任务前先拿 5 条数据估算单条成本。',
        check: '你知道自己这次调用花了多少 token，并能说出最费钱的那一段输入是什么。' },
      { h: '接一个自己的小页面',
        p: ['后端只暴露一个接口（如 POST /api/chat），前端把用户输入发给它，再把返回的内容显示出来。关键是 Key 只能放在后端或环境变量里，浏览器里直接调用会泄露。',
          '如果不想写后端，可以用带服务端能力的平台（如 Vercel 函数、Cloudflare Workers）或低代码工具（扣子 API、Dify 应用 API）中转。'],
        check: '你在网页上输入一句话，能看到模型回复，且在浏览器开发者工具里看不到你的 Key。' },
      { h: '出错时怎么查',
        p: ['把常见报错对号入座，比反复重试快：'],
        list: ['401 Unauthorized：Key 错误、没带 Bearer 前缀、环境变量没生效', '429 Too Many Requests：触发限流，加指数退避重试（间隔 1 秒、2 秒、4 秒）', '400 Bad Request：多半是模型名写错或 messages 结构不对', '超时：给请求加 timeout，长任务改用异步或流式', '回答被截断：提高 max_tokens，或检查是否触发了平台内容限制'],
        check: '你至少遇到并解决过一次报错，能说出错误码对应的原因。' }
    ],
    pitfalls: [
      '把 API Key 写进前端代码或推到公开仓库：泄露最快的两种方式。',
      '不同平台的模型名照抄：聚合平台的模型名是完整路径，如 Qwen/Qwen2.5-7B-Instruct。',
      '不加预算就写自动循环调用：先设调用上限和预算，再写自动化。',
      '把「免费额度」当成永久免费：额度用完会直接报错，先看规则和有效期。'
    ],
    docs: [
      { label: 'DeepSeek 开放平台 API 文档', url: 'https://platform.deepseek.com/api-docs/zh-cn/' },
      { label: '硅基流动文档', url: 'https://docs.siliconflow.cn/' },
      { label: 'OpenAI Python SDK（GitHub）', url: 'https://github.com/openai/openai-python' }
    ],
    videos: [
      { label: '满血版 DeepSeek API 使用教程', url: 'https://www.bilibili.com/video/BV1zVAHesEv7', src: 'B站', meta: '2025-02' }
    ],
    videoSearch: 'DeepSeek API 调用 教程 Python' },

  { id: 't7', no: '07', title: '用 Deep Research 做一次完整调研', minutes: 30, level: '基础', updated: '2026-12-22', cover: 'tutorial-2.v2.webp',
    summary: '从「问一句它答一句」到「交给它一个题目，拿回一份带出处的报告」。附题目模板、核对方法和一页纸压缩提示词。',
    audience: '要做竞品分析、行业调研、选品或写方案的人。',
    prep: '一个带联网搜索的助手或 Deep Research 类工具（如 Kimi 深度研究、Perplexity、Gemini），以及一个具体题目。',
    outcome: '用一条可复用的调研流程，拿到一份每个关键数字都能追到来源的一页纸结论。',
    tools: ['kimi', 'perplexity', 'metaso', 'notebooklm'],
    steps: [
      { h: '先把题目写成一个能研究的范围',
        p: ['「帮我研究一下咖啡市场」不是一个研究题目；「2026 年中国三线城市现磨咖啡市场规模与主要品牌门店分布，用于评估是否加盟」才是一个。把题目写成一段话，包含：对象、范围（时间 / 地域）、用途，以及你最想回答的 3 个问题。'],
        code: [{ label: '题目模板', text: `研究对象：【市场 / 行业 / 产品 / 政策】\n范围：时间【2024 年至今】，地域【中国 / 某省 / 海外】\n用途：【决定是否投入 XX / 写一份给老板的报告 / 选品】\n希望重点回答的 3 个问题：\n1. 【规模与增速】\n2. 【主要玩家与差异】\n3. 【风险与不确定性】` }],
        check: '你把题目缩到一段话，并能说出这份研究要帮你做什么决定。' },
      { h: '让工具先列计划，而不是直接开搜',
        p: ['Deep Research 类工具会先消化题目、必要时向你反问，再自己拆子问题、多轮检索并交叉验证，最后输出带引用的长报告。这个流程通常要几分钟到二十几分钟，期间可以离开页面。',
          'Kimi 深度研究会先问几个澄清问题，认真回答它——这一轮回答直接决定后面检索的方向。回答时给出边界（例如「只看国内、不接受自媒体来源」）比空泛的「都要」有用。'],
        tip: '如果题目已经很明确，可以在提交后跳过澄清或选择「纳入全部内容」；第一次用，建议走一遍澄清，体会它如何拆解问题。',
        check: '工具给出了研究计划或澄清问题，你确认后它开始检索。' },
      { h: '读报告的方法：先看引用，再看结论',
        p: ['报告出来后不要从头读。先翻到最后的引用列表，看来源是官方统计、行业报告、媒体还是博客；再对照正文里的数字，逐条抽查最关键的 3–5 个数据点，点开原文确认。',
          '经验规则：官方文件、上市公司财报、行业协会报告 > 主流媒体 > 自媒体和博客。如果关键数字只有自媒体来源，就把这条结论标成「待核实」。'],
        list: ['每一句带数字的话，都问一句「这个数字是哪来的」', '两个来源说法打架时，记录分歧本身——这往往是最有价值的部分', '带日期引用：2024 年的数据不能当作 2026 年的现状'],
        check: '你能说出报告里最关键的 3 个数字的来源，并判断它们是否可靠。' },
      { h: '用交叉验证排除幻觉',
        p: ['AI 生成的报告也可能编造来源。除了抽查原文，还可以换一个工具或模型问同一个问题，看结论是否一致；或者让它「列出反对你结论的证据」，当一次反方。'],
        code: [{ label: '让 AI 自己找反例', text: `针对上面「主要品牌门店集中在一二线」的结论，请专门查找相反的证据：有没有三线城市增速超过一二线的数据或案例？列出你找到的出处和日期。` }],
        check: '你找到了至少一条和主结论不一致的证据，并记录了它是否成立。' },
      { h: '压缩成一页结论和行动项',
        p: ['给老板或自己看的不是 1 万字报告，而是一页纸。让工具把报告压缩成：三条结论（每条一句，带数字和出处）、两条风险、一个建议动作。'],
        code: [{ label: '一页纸压缩提示词', text: `把上面的研究报告压缩为一页纸，结构如下：\n1. 结论（3 条，每条不超过 40 字，末尾标出处序号）\n2. 关键数据（不超过 5 个，分别写明来源与日期）\n3. 风险与不确定性（2 条）\n4. 建议动作（1 条，可执行、可验证）\n不要复述过程，不要写空话。` }],
        check: '你拿到了一份一页纸结论，能直接贴进邮件或汇报文档。' },
      { h: '把这次调研变成模板',
        p: ['把好用的题目模板、追问话术和检查清单存下来，下次换主题只替换方括号里的内容。调研的产出不只是报告本身，还有一套可复用的「提问 → 核对 → 压缩」流程。'],
        check: '你把这次用过的题目模板和一页纸提示词存进了自己的模板库。' }
    ],
    pitfalls: [
      '题目太泛：范围越大，报告越空。',
      '跳过澄清问题：它只能按默认方向猜，后面返工更多。',
      '把报告里的链接当成已核实：链接可能是编的或打不开，关键处必须点开。',
      '把 1 万字报告原样转发：收件人不会读；先压成一页纸。',
      '忘记标注日期：调研结果会过期，写清「数据截至某年某月」。'
    ],
    docs: [
      { label: 'Kimi 深度研究官方说明', url: 'https://www.kimi.ai/zh-hans/help/deep-research/deep-research-overview' },
      { label: 'Kimi 深度研究功能介绍', url: 'https://www.kimi.com/features/deep-research' },
      { label: '秘塔 AI 搜索', url: 'https://metaso.cn/' }
    ],
    videos: [],
    videoSearch: 'Kimi 深度研究 Deep Research 实测' },

  { id: 't8', no: '08', title: '本地知识库：把公司文档变成问答助手', minutes: 40, level: '进阶', updated: '2026-12-22', cover: 'tutorial-3.v2.webp',
    summary: '用现成工具把散落的文档接成一个能问答的知识库：整理、分段、召回测试、限定回答范围，并知道答错时该查哪一层。',
    audience: '手里有一堆产品文档、制度或项目资料，想随时能问的人。',
    prep: '先整理好 10–50 份常用文档（PDF、Word 或 Markdown 均可），以及 Dify、RAGFlow、AnythingLLM 中的任意一个。',
    outcome: '把一批文档接成问答库，能定位答错是切块、检索还是模型的问题，并有一套回归测试清单。',
    tools: ['dify', 'anythingllm', 'ragflow', 'fastgpt'],
    steps: [
      { h: '先整理文档：格式和命名比工具重要',
        p: ['知识库答错，一半原因在文档本身。开始前先做三件事：统一命名（如 产品手册_v3_2026.pdf）、去掉重复和过期版本、扫描版 PDF 先 OCR 成可搜索文字。'],
        list: ['只放「事实性」文档：制度、产品说明、FAQ、流程规范', '不放聊天记录、草稿和互相矛盾的旧版本', '一份文档只讲一件事，长篇手册按章节拆分上传'],
        p2: ['先想清楚使用者会问哪三类问题（如「报销标准」「产品参数」「流程找谁」），用这些问题去筛文档。'],
        check: '你整理好 10 份以上、命名清楚、无重复版本的文档。' },
      { h: '选一个上手工具',
        p: ['零基础先试 AnythingLLM（桌面应用，装上就能用）或 Dify 云端版（cloud.dify.ai，网页操作）；要在公司内网私有化部署，选 Dify 社区版（Docker 部署）或 RAGFlow。下面以 Dify 为例，AnythingLLM 的流程类似。'],
        tip: '不用一次把文档全传进去。先用 10 份跑通问答，确认效果再决定要不要扩。',
        check: '你能登录所选工具，并看到创建知识库的入口。' },
      { h: '建知识库：上传、分段、处理',
        p: ['在 Dify 里进入「知识库 → 创建」，上传文档后设置分段：分段长度（如 500 字符）和重叠（如 50 字符）。分段太大，检索会带回一堆无关内容；太小，会把一个完整知识点切碎。',
          '上传后选择索引方式（高质量用向量模型，经济用关键词），等文档处理到「可用」。处理失败的文档多半是格式或扫描件问题，单独处理，不要跳过。'],
        check: '知识库里所有文档状态都是「可用」，没有红色的失败项。' },
      { h: '召回测试：先看它找得对不对',
        p: ['知识库建好后，先做「召回测试」：输入使用者会问的原话，看返回的片段是否真的包含答案。检索不对，后面的模型再强也没用。'],
        list: ['问 5 个典型问题，看前 3 条结果里有没有答案', '如果不准，先调分段大小，再考虑换更强的向量模型', '再做一次「问库里没有的内容」，看是否返回空'],
        check: '至少 4/5 的典型问题能在前三条检索结果里找到依据。' },
      { h: '建一个问答应用，并限定回答范围',
        p: ['新建「聊天助手」或「知识库问答」，关联知识库，然后在系统提示里写清楚：只根据检索到的内容回答；找不到就说「知识库中没有这部分内容」。',
          '打开「引用与归属」，让每条回答都能点开看到来源文档和片段。这既是给使用者的信任，也是你排查错误最快的方式。'],
        code: [{ label: '系统提示词（Dify 中用 {{#context#}} 插入知识）', text: `你是一个严谨的问答助手。请只依据下面提供的知识片段回答问题，不要使用知识片段以外的信息。\n如果片段里没有能回答问题的内容，直接回答「知识库中没有找到相关内容」，不要猜测。\n回答时尽量引用原文表述。\n\n知识片段：\n{{#context#}}` }],
        check: '问一个库里有的问题，回答正确且能看到引用；问一个库里没有的问题，它明确说不知道。' },
      { h: '测试与更新：文档改了怎么同步',
        p: ['上线前建一张测试清单：20 个常见问题 + 5 个「库里没有」的问题，每次改文档后重跑一遍。文档更新时，在知识库中删除旧版本、上传新版本，等索引重建完成（不要让两版并存）。',
          '回答不稳时按顺序排查：检索片段对不对 → 分段是否合理 → 提示词约束是否到位 → 模型能力是否够。多数问题卡在第一层。'],
        check: '你有一份 25 题的测试清单，并且知道答错时先查检索片段。' },
      { h: '上线与分享',
        p: ['Dify 里可以把应用发布为网页链接、嵌入到已有网站（iframe），或者用 API 接到企业微信 / 飞书机器人。确认愿意让谁用，再决定公开范围；涉及敏感文档时，优先本地部署而不是云端。'],
        check: '你把链接发给了第一位真实使用者，并收到了至少一条反馈。' }
    ],
    pitfalls: [
      '把整个共享盘不分版本全丢进去：检索回来的可能是三年前的旧制度。',
      '分段太大或太小：太大答非所问，太小答不完整；先跑召回测试再定。',
      '提示词不写「找不到就说找不到」：模型会热心地自己编。',
      '扫描件 PDF 直接上传：没有文字层，检索为空，先做 OCR。',
      '文档更新后旧版本没删：两个版本互相打架，助手回答忽左忽右。'
    ],
    docs: [
      { label: 'Dify 官方文档（中文）', url: 'https://docs.dify.ai/zh-hans' },
      { label: 'AnythingLLM 文档', url: 'https://docs.anythingllm.com/' },
      { label: 'RAGFlow 文档', url: 'https://ragflow.io/docs/dev/' }
    ],
    videos: [
      { label: '黑马程序员：Dify 零基础入门到项目实战', url: 'https://www.bilibili.com/video/BV116w5zuEbo', src: 'B站', meta: '约 5 小时 · 2026-03' }
    ],
    videoSearch: 'Dify 知识库 教程' },
  { id: 't9', no: '09', title: 'AI 短视频工作流：从脚本到成片', minutes: 45, level: '基础', updated: '2026-12-22', cover: 'tutorial-4.v2.webp',
    summary: '用文字生成画面、用首帧稳住风格、再用剪辑串起来，做一条能发布的 30 秒内容。附分镜模板和参数清单。',
    audience: '做小红书、抖音或视频号，想提高更新频率的创作者。',
    prep: '即梦或可灵账号、剪映（或同类剪辑工具），以及一份写好的 30 秒脚本。',
    outcome: '走完分镜、生成、配音、字幕、剪辑全流程，产出一条 30 秒成片并能复用到下一条。',
    tools: ['jimeng', 'kling', 'hailuo', 'jianying'],
    steps: [
      { h: '先写分镜脚本，再打开任何生成工具',
        p: ['AI 视频最容易犯的错是边想边生成。先把 30 秒拆成 5–6 个镜头，每个镜头写清：画面里有什么、主体做什么动作、镜头怎么动、多长。'],
        code: [{ label: '30 秒分镜脚本示例（6 镜 × 5 秒）', text: `镜 1｜特写：清晨的窗台，一杯冒着热气的咖啡，镜头缓慢推近\n镜 2｜中景：女孩伸手拿起杯子，微笑（固定镜头）\n镜 3｜全景：她坐在书桌前打开笔记本，阳光从侧后方打进来\n镜 4｜特写：手在键盘上敲字，屏幕出现文档标题（镜头轻微横移）\n镜 5｜中景：她抬头看向窗外，轻轻舒一口气\n镜 6｜特写：杯子放下，画面渐暗，出现片名标题` }],
        p2: ['一个镜头只安排一个主要动作。动作越多，AI 越容易崩。'],
        check: '你有一份 5–6 镜的脚本，每条都知道要生成什么画面。' },
      { h: '先出图，再用图生视频：稳定风格的关键',
        p: ['直接文生视频随机性大，人物和风格每镜都不一样。更稳的做法：先用图像生成（即梦 / 可灵 / 通义万相）把每个镜头的首帧做成一张图，挑出满意的一张；再把这张图交给图生视频，写清动作和运镜。',
          '提示词按「主体 + 动作 + 场景 + 光线 + 镜头 + 风格」写，别堆形容词，先写画面里具体发生什么。要做多镜头短片时，先建立同一个人物参考图，所有镜头都基于它生成，避免人脸在不同镜头间跳变。'],
        code: [{ label: '图生视频动作描述示例', text: '女孩缓慢抬起手拿起咖啡杯，轻轻吹了一口气，镜头缓慢推近，晨光从窗户照入，画面稳定，人物面部保持不变' }],
        tip: '第一次先用 5 秒版本试效果，确认动作和画面没崩，再生成更长的。',
        check: '你拿到了每个镜头的 5 秒左右视频片段，人物或主体在不同片段里看起来是同一个人。' },
      { h: '用首尾帧做转场和变装',
        p: ['想让两个画面之间自然过渡（变装、转场、化身），用「首尾帧」功能：起始画面放 A，结束画面放 B，提示词写中间发生了什么。运镜词（如「镜头环绕到正面」「镜头推近」）能显著改善过渡质量。',
          '首尾帧支持哪些模型版本，各平台不同，生成前看清楚。过渡失败时，先简化动作描述，只保留一个主要变化。'],
        tip: '人物面部特写、大幅转身、手指特写最容易崩；尽量放在远景或中景，或者拆成两个镜头。',
        check: '你至少做成了一次首尾帧过渡，画面没有明显跳变。' },
      { h: '配音、字幕与剪辑',
        p: ['把生成的片段按脚本顺序导入剪映，剪掉每段开头结尾不满意的部分。配音可以用 AI 配音（剪映自带或讯飞配音），字幕用「识别字幕」自动生成后逐句校对。背景音乐音量压低到人声之下，重要句子加字幕强调。'],
        list: ['节奏：每镜 4–5 秒，一个镜头只讲一个信息点', '字幕：一句不超过 12 个字，一行放得下', '配音：语速比日常稍快，开头 3 秒必须出现钩子', '结尾：留 2 秒片尾，放一句引导评论的话'],
        check: '你导出了一条 30 秒左右、带配音和字幕的成片。' },
      { h: '发布前检查与标注',
        p: ['发到抖音、视频号、小红书时勾选「AI 生成」标识——平台对 AI 内容有标注要求，不标注被识别出来容易限流。发布前核对数字、人名、品牌名，检查画面里有没有不该出现的文字或 logo。'],
        check: '发布页面上已勾选 AI 标识，画面与文案没有事实性错误。' },
      { h: '把参数固化成自己的模板',
        p: ['把这次验证有效的提示词结构、镜头长度、配音音色、字幕样式记下来，下次直接复用；再进一步，可以整理成固定的分镜表模板。做内容拼的是稳定更新，模板让每条视频的起点相同。'],
        check: '你写下了一页「本账号出片参数表」，下一条视频照着它直接开工。' }
    ],
    pitfalls: [
      '跳过脚本直接生成：素材一堆，拼不成故事。',
      '每个镜头都用文生视频：人物和画风各不一样，观众一眼出戏。',
      '动作描述太复杂：一次只安排一两个动作，失败率会明显下降。',
      '忘记标注 AI 生成：平台会限流，且可能违规。',
      '把生成视频当成品：配音、字幕、剪辑才是成片的关键。'
    ],
    docs: [
      { label: '即梦 · AI 视频生成器说明与常见问题', url: 'https://jimeng.jianying.com/tools/ai-video-generator' },
      { label: '可灵 AI', url: 'https://klingai.kuaishou.com/' },
      { label: '剪映', url: 'https://www.capcut.cn/' }
    ],
    videos: [],
    videoSearch: '即梦 AI 图生视频 教程' },

  { id: 't10', no: '10', title: '用 n8n 做自动化：让 AI 定时帮你干活', minutes: 50, level: '进阶', updated: '2026-12-22', cover: 'tutorial-5.v2.webp',
    summary: '把定时器、网页、表格、邮箱和模型连成一条自动流程，每天少做一遍重复操作。包含 Docker 启动命令和失败通知的做法。',
    audience: '有重复性跨工具工作，想用自动化省时间的人。',
    prep: 'n8n 账号（云端试用或自托管均可），并选定一个想自动化的重复任务。',
    outcome: '搭出一条能定时触发、调用模型并通知结果的自动化流程，并知道怎么让它失败时告诉你。',
    tools: ['n8n', 'coze', 'make', 'zapier'],
    steps: [
      { h: '先画流程：触发器、动作、条件',
        p: ['n8n 里一个自动化叫工作流（Workflow），由一串节点（Node）组成。动手前先用三句话回答：什么时候触发（定时 / 收到消息 / 表格新增一行）、依次做什么、哪一步要看情况。'],
        code: [{ label: '用文字画出流程', text: `触发器：每周一 08:00（Schedule Trigger）\n动作 1：抓取 3 个网站的新文章（HTTP Request / RSS）\n动作 2：用大模型把标题和摘要整理成 5 条要点（AI 节点）\n动作 3：发到飞书群或邮箱（飞书节点 / Send Email / Webhook）` }],
        check: '你写出了包含触发器和至少两个动作的流程。' },
      { h: '搭建第一条工作流：从最简单的开始',
        p: ['登录 n8n（云端版，或本机 Docker 启动后访问 localhost:5678），新建工作流。先只放两个节点：Schedule Trigger 和一个 HTTP Request，点「Execute Workflow / 测试工作流」看能不能跑通，再逐步加节点。',
          '每加一个节点就测试一次，打开节点的「Output」面板看它输出的数据结构——n8n 里所有数据都以 JSON 形式在节点间传递，后面写表达式都要看这个结构。'],
        code: [{ label: '自托管：Docker 启动 n8n（数据目录要挂载出来）', text: `docker run -d --name n8n -p 5678:5678 \\\n  -v n8n_data:/home/node/.n8n \\\n  n8nio/n8n` }],
        tip: '自托管时用 Docker 最省事，一定要把数据目录挂载出来，否则容器删了工作流也没了。',
        check: '你手动触发了一次工作流，能在节点输出里看到预期的 JSON 数据。' },
      { h: '把 AI 节点接进去',
        p: ['n8n 的 AI 节点可以接 OpenAI、Anthropic 等云端模型，也可以通过 OpenAI 兼容接口接国内模型或本地 Ollama。在节点里新建凭证（Credential），填平台 Key 和 Base URL，选好模型。',
          '最常用的模式有两种：Basic LLM Chain（给一段提示词，拿回复）和 AI Agent（可接工具和记忆）。提示词里可以用 {{ $json.字段名 }} 引用前一个节点的输出。'],
        code: [{ label: 'LLM 节点里的提示词示例', text: `把下面这篇内容整理成 3 条要点，每条不超过 40 字，只输出要点列表：\n{{ $json.content }}` }],
        check: '你在工作流里成功调用了模型，并拿到了整理后的文本。' },
      { h: '接一个结果出口并正式跑一次',
        p: ['最后把结果发出去：发邮件（Send Email）、发到飞书或企业微信机器人（HTTP Request 的 Webhook 地址），或者写回飞书多维表格 / 在线表格。配置好之后点「Activate」激活，定时触发器才会生效。',
          '第一次运行后打开「Executions」，看每一步的输入输出和耗时。失败的那一步会标红，点进去能看到错误信息。'],
        check: '到点了（或手动）工作流自动跑了一次，消息真的到了你的群或邮箱里。' },
      { h: '出错重试与人工确认',
        p: ['自动化最怕「悄悄失败」。给关键节点设置重试（节点的 Settings → Retry On Fail），并加一条错误处理分支：一旦失败，就发一条通知给负责人，而不是没有任何反应。',
          '涉及对外发送或不可逆操作的流程，加一步「人工确认」更稳妥：例如先生成草稿发给自己，确认后再发群。'],
        check: '你故意让一个节点失败，并收到了失败通知。' },
      { h: '从每天一次的小任务开始',
        p: ['别一上来就搭大工程。挑一个每天或每周重复、耗时 5–10 分钟的小任务，先跑顺两周再考虑加功能。n8n 模板库里有很多现成工作流，可以导入后改。'],
        list: ['RSS 订阅 → AI 摘要 → 发飞书群', '表单新增一行 → AI 分类 → 写入表格', '定时抓取价格 → 变动超过阈值时提醒', '收到邮件附件 → 存网盘 → 通知负责人'],
        check: '你选定了一个连续两周都值得跑的小任务，并写下了它的触发频率。' }
    ],
    pitfalls: [
      '一次搭几十个节点的复杂流程：先跑通三步，再往上叠。',
      '不看节点数据结构就写表达式：先执行节点，看 Output 里的字段名。',
      '没点 Activate 就以为在跑：n8n 的定时触发器必须激活。',
      '自托管不挂载数据目录：容器一删，工作流全没了。',
      '没有失败通知：流程坏了几天都没人知道。'
    ],
    docs: [
      { label: 'n8n 官方文档', url: 'https://docs.n8n.io/' },
      { label: 'n8n 工作流模板库', url: 'https://n8n.io/workflows/' },
      { label: 'n8n 零基础实战教程仓库（含各期工作流文件）', url: 'https://github.com/NanGePlus/N8NWorkflowsTest' }
    ],
    videos: [
      { label: 'n8n 基础入门一次搞定：Docker 部署、升级、汉化与开发入门', url: 'https://www.bilibili.com/video/BV1Aq1NBYELp', src: 'B站', meta: '2025-10' },
      { label: '3 分钟搭建 n8n 自动化平台', url: 'https://www.bilibili.com/video/BV11pSjBLEAi', src: 'B站', meta: '2025-11' }
    ],
    videoSearch: 'n8n 入门 教程 工作流' },

  { id: 't11', no: '11', title: '用 AI 做一份能看的 PPT 与周报', minutes: 25, level: '入门', updated: '2026-12-22', cover: 'tutorial-1.v2.webp',
    summary: '你给要点和素材，让 AI 出结构、出排版，人只负责删掉空话和错话。含素材清单模板和固定的周报提示词。',
    audience: '每周要交周报、经常要做汇报，但不想花时间排版的上班族。',
    prep: '先列好现成的素材要点（数据、进展、下一步），再准备任意一个能生成 PPT 的工具（如 Gamma、通义、WPS AI）。',
    outcome: '用 AI 出初稿，并在 20 分钟内改成像样的汇报材料，同时沉淀出可复用的周报模板。',
    tools: ['gamma', 'wpsai', 'tongyi', 'napkin'],
    steps: [
      { h: '先准备「素材清单」，不要直接说「做个 PPT」',
        p: ['AI 做 PPT 的质量，取决于你给的原料。用 10 分钟列一张清单：这份 PPT 给谁看、要对方做什么决定、必须出现的 5 个事实（带数字）、已知的反对意见。'],
        code: [{ label: '素材清单模板', text: `受众：部门负责人 / 客户 / 学生\n目的：汇报 Q4 进展，并申请明年预算\n必须出现：\n- 完成率 92%（目标 90%）\n- 新增用户 1.2 万，环比 +18%\n- 明年预算申请 80 万，主要投向 2 项\n反对意见：老板可能问「为什么增长但利润没涨」\n风格：简洁商务，蓝灰色系，12 页左右` }],
        check: '你列出了至少 5 条带数字的事实，和一句希望听众听完做什么。' },
      { h: '让 AI 先出提纲，你来砍到三页',
        p: ['把素材清单交给助手，让它先出大纲（每页标题 + 3 个要点），不要直接生成幻灯片。拿到大纲后自己做减法：听众最需要记住的只有 3 件事，其余全砍。'],
        code: [{ label: '让 AI 出大纲的提示词', text: `根据下面的素材清单，生成一份 10 页以内的 PPT 大纲。每页给出：标题（不超过 12 字）、3 个要点（每条不超过 25 字）、配图建议。\n要求：第一页一句话结论，最后一页只放一个行动请求。\n【粘贴素材清单】` }],
        check: '你把 AI 给的大纲砍到了更少，且每一页都有存在的理由。' },
      { h: '一键生成排版，再逐页改标题和数字',
        p: ['把确认后的大纲交给生成工具。Gamma：选择「粘贴文本 / Generate」，粘贴大纲，选主题风格后生成；WPS AI：打开演示，点击「WPS AI → 一键生成 PPT」，输入主题或上传文档；通义、讯飞的 AI PPT 流程类似。',
          '生成出来的是初稿。逐页做四件事：把标题改成「结论句」而不是「名词短语」；核对每个数字；删掉空话；把占位配图换成自己的素材（截图、图表）。'],
        tip: 'AI 生成的 PPT 不要原样拿去汇报：泛化的措辞和占位数据最容易被看出来。',
        check: '每一页标题都是一句结论，所有数字都和素材清单一致。' },
      { h: '把周报也做成固定模板',
        p: ['周报比 PPT 更适合模板化。让 AI 按固定结构生成，你只补充和删改；结构固定之后，每周只需要贴流水记录。'],
        code: [{ label: '周报提示词（存成模板）', text: `根据我下面的流水记录，写一份周报，结构为：\n1. 本周完成（3–5 条，每条写清结果或数据）\n2. 进行中（标注进度百分比）\n3. 风险与需要支持（没有就写「无」）\n4. 下周计划（3 条以内）\n要求：不写「继续推进」「持续跟进」等空话，总字数 300 字以内。\n【粘贴流水记录】` }],
        check: '你用同一套模板生成了一份周报，并且修改时间不超过 5 分钟。' },
      { h: '沉淀自己的模板与素材库',
        p: ['把验证过的提示词、大纲结构、配色方案和常用图表存起来。下次做同类型汇报，从模板出发，只替换数据。这是 AI 帮你省时间最稳定的方式。'],
        check: '你至少保存了 1 份汇报模板和 1 份周报模板，并给它们起了好找的名字。' }
    ],
    pitfalls: [
      '直接说「帮我做个 PPT」：素材越少，结果越空。',
      '跳过提纲直接生成：结构乱了，改起来比重做还慢。',
      '不核对数字和占位图：AI 会编数据，汇报时最致命。',
      '不给页数和受众：出来的要么太长，要么太浅。'
    ],
    docs: [
      { label: 'WPS AI 生成 PPT 全流程教程', url: 'https://plus.wps.cn/blog/p109384.html' },
      { label: 'Gamma', url: 'https://gamma.app/' },
      { label: '通义千问', url: 'https://tongyi.aliyun.com/' }
    ],
    videos: [],
    videoSearch: 'AI 生成 PPT 教程' },

  { id: 't12', no: '12', title: '手机上的 AI：把助手装进口袋', minutes: 20, level: '入门', updated: '2026-12-22', cover: 'tutorial-2.v2.webp',
    summary: '不装电脑、不配环境，用手机 App 把查资料、录音转写、拍照识字、修图这些事交给 AI。附语音输入的说话公式。',
    audience: '主要用手机，想先把最常用的几个场景用起来的人。',
    prep: '一部手机，并在应用商店挑一个主助手装上（豆包、腾讯元宝、夸克任选其一）。',
    outcome: '把手机助手变成随身的记录、查询和修图入口，并养成不泄露隐私的使用习惯。',
    tools: ['doubao', 'yuanbao', 'quark', 'autoglm'],
    steps: [
      { h: '选一个主助手，而不是装五个',
        p: ['豆包功能全、语音自然；腾讯元宝长于公众号内容与长文整理；夸克偏工具（网盘、扫描、搜索）。任选一个，把其他的先卸掉或至少不用，先把它用熟。'],
        list: ['先用它做三件事：查资料、语音提问、拍图提问', '一周后再判断是否要换或加一个', '关闭不必要的通知，避免被打扰'],
        check: '你装好了一个助手并完成登录。' },
      { h: '语音输入：说清楚四件事',
        p: ['手机打字慢，语音是主要输入方式。说话时把四件事说全：要做什么、给谁用、多长、什么语气。例如：「帮我回一条微信，同事问我周五能不能开会，说我周五上午有客户，改到下午三点可以。」',
          '嘈杂环境容易识别错，说完扫一眼文字再发送。涉及数字和专有名词，一定要检查识别结果。'],
        check: '你用语音完成了一次提问，并检查了识别出的文字。' },
      { h: '拍照提问：识图、扫描、翻译',
        p: ['点输入框旁的相机或「拍照提问」：拍菜单让它翻译、拍白板让它整理成纪要、拍药盒或电器说明让它解释用法、拍文档让它转成可复制的文字。',
          '扫描转文字时保持光线均匀、画面端正，一次只拍一页，识别率最高。生成的文字记得校对一遍再使用。'],
        check: '你用拍照功能完成了一次文字提取或翻译。' },
      { h: '把手机 Agent 用在小事上',
        p: ['支持 Agent 模式的助手（如豆包的智能体、夸克的 AI 搜索与工具模式）能调用工具完成多步任务：查快递、查票、比价、生成图片、整理行程。打开 Agent 模式，用一句话交任务，遇到需要登录或支付的环节，它会停下来等你确认。'],
        tip: '涉及付款、订票、授权登录，务必在最后一步自己核对金额和日期后再确认。',
        check: '你用 Agent 模式完成了一次多步查询（例如查快递或比价）。' },
      { h: '日常四个高频场景，先练熟一个',
        p: ['不用全学，挑一个这周就会用到的场景练熟：'],
        list: ['会议录音转纪要：录完 → 转文字 → 让它按「结论 / 待办 / 负责人」整理', '买菜清单：拍冰箱或口述，让它按品类列出清单', '孩子作业辅导：拍题 → 先要思路，再要答案，不直接给答案', '出门前问天气穿搭：说清城市、场合、时长'],
        check: '你用手机助手完成了一件真实的小事，并知道下次怎么用。' },
      { h: '隐私与安全习惯',
        p: ['默认助手会保存你的对话用于改进服务。不要把身份证号、银行卡、密码、公司未公开文件直接发进去；确需处理敏感内容时，先删掉姓名、号码、账号等可识别信息。'],
        list: ['定期清理对话记录', '关闭不需要的通讯录、相册权限', '不在公共 Wi-Fi 下操作需要支付的功能'],
        check: '你检查了一遍应用的权限设置，关掉了不需要的那几项。' }
    ],
    pitfalls: [
      '装五个助手：没有一个用熟，反而更乱。',
      '语音说完不看文字：识别错误会导致答非所问。',
      '把证件照和银行卡直接发给 AI：信息泄露风险高。',
      '让 AI 直接给作业答案：辅导要的是过程，不是结果。'
    ],
    docs: [
      { label: '豆包', url: 'https://www.doubao.com/' },
      { label: '腾讯元宝', url: 'https://yuanbao.tencent.com/' },
      { label: '夸克', url: 'https://quark.cn/' }
    ],
    videos: [],
    videoSearch: '豆包 手机 App 使用教程' }
];

/* ---------- 行业观察 ---------- */
/* 分类使用固定枚举，避免同类文章出现近义分类；月度观察通过 featured + monthly 标记，
   同时归入「趋势观察」，既作为专题入口，也参与分类筛选与月份归档。 */
const INSIGHT_CATS = ['趋势观察', '技术专题', '开源生态', '应用实践', '工具评测', '产业观察'];
const INSIGHT_TOPICS = ['行业趋势', '本地部署', '开源模型', '工作流', '企业落地', '工具选型'];
const INSIGHTS = [
  {
    id: 'i9',
    date: '2026-12-24',
    cat: '趋势观察',
    featured: true,
    topic: '行业趋势',
    tags: ['Agent', '工作流', '年度回看'],
    verified: '2026-12-25',
    title: '年末回看：AI 从「回答问题」转向「交付结果」',
    read: '9 分钟',
    summary: '年底各家回顾里出现频率最高的词不是模型，而是代理。变化不在参数，在于人把哪一段工作交了出去。',
    points: ['官方年度回顾开始用「代理时代」描述产品线的变化', '开发者把整块任务交给独立会话，而不是逐句追问', '交付结果能否被验证，成了新的摩擦点', '普通用户要学的不是提示词技巧，而是拆任务与验收'],
    body: ['把今年几家公司的年度回顾放在一起看，措辞的变化比产品清单更有意思。Google 把 2026 年称为面向代理时代的研究突破之年，MIT Technology Review 用十张图表复盘这一年，讲的也是能力如何进入日常使用，而不是谁的参数更多。宣传口径会变，但多家同时改口，通常说明产品形态已经换了。', '更具体的证据来自一线开发者。The Decoder 报道 Claude Code 的作者 Boris Cherny 把大部分工作放到云端会话里，交给自动模式跑完再收结果；InfoQ 的中文报道里也出现「超过一年没手写代码、长期路线图被取消」这类工作流描述。这些是个案，不能当成行业平均值，但它们展示了一种和「问答式 AI」完全不同的用法。', '问答和委托的差别在验收。问答错了，人当场就能看出；委托出去一段工作，错误可能藏在中间的十几步里。所以今年真正被反复讨论的是护栏、监控、评估和可回溯记录：AWS 在 Bedrock AgentCore 里开放第三方护栏，DeepMind 写了内置安全监督代理的早期评估，METR 连续发布对代理控制与监控系统的独立评估。这些工作听起来不热闹，却是「敢不敢交出去」的前提。', '对普通用户，变化落在两件小事上。一是把任务说清边界：给什么材料、允许动哪些文件、做到什么程度算完，比反复调提示词有用。二是留一个验收动作：让 AI 输出结果的同时附上它依据了什么、跳过了什么，人只检查这两项。委托的收益来自少管过程，风险也来自少管过程。', '还有一个容易被忽略的成本。Ethan Mollick 在 One Useful Thing 里用「组织与个人的落差」形容一种现象：个人用得很顺，组织流程没跟上，收益就卡在交接处。工具已经能够跑完一整段任务，但审批、责任归属和同事之间的配合还是按旧节奏走，这部分不会由模型升级自动解决。', '所以这一年的主线可以写得很朴素：能力继续涨，交互方式从「问」变成「交」，而决定体验的是交付之后的验证与流程改造。明年值得盯的也不是又出了哪个型号，而是有多少团队把「验收」这件事做成了标准动作。'],
    takeaway: '2026 年真正的变化是交互方式：从逐句问答转向整块委托，护栏、监控与验收随之成为必要环节，而不是附加功能。',
    limit: '本文依据公开发布的年度回顾、媒体报道与评估机构文章做趋势判断，属于编辑部整理，不代表各公司内部数据；引用的开发者工作方式是个案，不能推广到所有团队。',
    watch: ['官方是否把「代理」写进产品文档与计费说明', '护栏与监控能力是否成为平台默认配置', '团队是否出现明确的任务验收与回溯规范'],
    sources: [
      { label: 'Google AI Blog｜2026 年度回顾', url: 'https://blog.google/innovation-and-ai/technology/ai/2026-google-year-in-review/', note: '官方用「代理时代」总结全年，支撑产品形态变化的判断' },
      { label: 'MIT Technology Review｜10 张图表看 2026', url: 'https://www.technologyreview.com/2026/12/17/1153367/charts-ai-2026/', note: '提供年度变化的数据视角，用于交叉验证趋势而非单一来源' },
      { label: 'The Decoder｜Claude Code 作者的工作方式', url: 'https://the-decoder.com/how-claude-codes-creator-boris-cherny-changed-the-way-he-works-with-his-own-tool/', note: '委托式工作流的一手报道，对应「整块交给独立会话」' },
      { label: 'One Useful Thing｜组织与个人的 AI 落差', url: 'https://www.oneusefulthing.org/p/the-organizational-ai-gap', note: '支撑「收益卡在交接处」的判断' }
    ]
  },

  {
    id: 'i10',
    date: '2026-12-22',
    cat: '技术专题',
    topic: '工作流',
    tags: ['Agent', '安全护栏', '监控'],
    verified: '2026-12-25',
    title: '专题：Agent 的护栏，正在变成独立一层',
    read: '8 分钟',
    summary: '当模型开始自己调工具，安全检查不能再只放在输入框和输出框上，它开始拥有自己的产品形态。',
    points: ['第三方护栏被接进代理运行平台，检查覆盖提示、回答与工具调用', '安全监督本身被做成独立代理，实时看别的代理在做什么', '独立评估机构开始审查监控与控制系统是否有效', '对使用者来说，护栏的代价是延迟和额外配置'],
    body: ['过去的 AI 安全检查大多长在同一处：用户输入一段文本，系统检查；模型输出一段文本，系统再检查。代理把这条链路拉长了，它会在中途调工具、读文件、发请求，中间任何一步都不是纯粹的「回答」。护栏因此要从两个点扩成一整层。', 'AWS 在 12 月的 Bedrock AgentCore 文章里给了一个具体形态：平台支持接入第三方护栏，把已有供应商的安全检查施加到代理提示、模型回答和工具交互上，最终由 AgentCore 的策略做允许或拒绝。重点不是又多了一个开关，而是检查对象从文本变成了「一次动作」。', 'Google DeepMind 的做法更进一层，它发布了内置安全监督代理的早期评估，让一个代理实时照看另一个代理的行为。同一时期，METR 公布了对代理控制与监控系统的独立评估，以及关于模型隐藏偏离任务行为能力的研究。厂商自建监督与第三方评估同时出现，说明这一层还没定型，也还没到可以只看宣传结论的阶段。', '这些变化对一个只想把 AI 用起来的人意味着什么？先是可控性变好：可以给代理设定「只读某些目录」「调用外部接口前先问一次」这类边界，而不是只能靠提示词里写一句「不要删文件」。其次是成本变具体：多一层检查就多一次等待，多一个策略要配置，出错时还要能查到是哪一步被拦下。', '还有一个现实问题：护栏本身也会拦错。The Verge 报道过模型在某些情况下开始拒绝大量数学请求，用户遇到的是「明明该做的事没做」。护栏过松会出事，过紧会变得不好用，中间的取舍需要按任务定，不存在一个适用于所有场景的档位。', '判断一个代理平台是否值得长期用，可以问三个问题：工具调用能不能单独设权限、被拦下的动作有没有记录、检查规则能否换成自己已经在用的那一套。答不上来的产品，演示再顺也只是演示。'],
    takeaway: '代理普及后，安全检查从「输入输出两个点」扩成覆盖工具调用的独立一层；选平台时要看权限粒度、拦截记录与规则可替换性。',
    limit: '所引资料以厂商公告和独立评估文章为主，评估结论针对特定模型与设置，不代表所有平台；护栏效果需要按自己的任务实测，本文不做性能比较。',
    watch: ['是否有统一的工具调用权限描述方式', '第三方护栏能否跨平台复用', '拦截记录是否进入常规审计流程'],
    sources: [
      { label: 'AWS ML Blog｜Bedrock AgentCore 第三方护栏', url: 'https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/', note: '官方说明检查覆盖提示、回答与工具交互，是「独立一层」的直接依据' },
      { label: 'Google DeepMind｜代理实时安全监督', url: 'https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/', note: '支撑「安全监督被做成独立代理」这一形态判断' },
      { label: 'METR｜代理控制与监控系统独立评估', url: 'https://metr.org/blog/2026-12-22-anthropic-control-assessment/', note: '提供第三方评估视角，用于说明该层尚未定型' },
      { label: 'The Verge｜模型拒绝大量数学请求', url: 'https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now', note: '支撑「护栏过紧影响可用性」的边界讨论' }
    ]
  },

  {
    id: 'i11',
    date: '2026-12-20',
    cat: '产业观察',
    topic: '企业落地',
    tags: ['Agent', '企业流程', '落地'],
    verified: '2026-12-25',
    title: '企业接 Agent，难的不是模型而是流程',
    read: '9 分钟',
    summary: '一批公开的落地案例都指向同一件事：把代理接进已有系统，工作量主要在流程、数据与责任划分上。',
    points: ['公开案例多在讲语义层、数据迁移与生产轨迹，而不是换更大的模型', '法务、财务、客服等场景先做的是把原有流程拆成可托付的步骤', '有团队用生产轨迹优化代理，把上线后的真实记录变成改进材料', '「谁对结果负责」比「模型多强」更早成为项目卡点'],
    body: ['12 月 AWS ML Blog 连着发了一批落地案例，把它们连起来读，比读任何一份模型榜单都更能说明企业里的真实工作。HPE 的财务团队先搭了一个语义层，让工程师和高管能用自然语言问多云成本；另一篇文章讲把 Tableau 或 Power BI 仪表盘迁移成可对话的分析；还有法务团队用代理搭内部工作流。这些项目里，模型只是其中一环。', '更值得看的是 Zuora 那个案例：团队把值班分诊代理从闭源模型换到开放权重模型，依据不是主观感觉，而是生产环境里留下的轨迹，再配合多轮强化学习做优化。这代表一种比较成熟的思路：上线不是终点，真实运行记录才是下一轮改动的输入。', '中文技术社区这边的关注点也很接近。InfoQ 用了不少篇幅讨论 FDE（前向部署工程师）这个角色，以及「一个销冠 Agent 项目，看清 FDE 怎么干活」「学 AI 的和干业务的各忙各的，先用四步把真场景找出来」。这些标题背后是同一个问题：懂模型的人和懂业务的人之间，缺一个把流程翻译成任务的角色。', '所以企业里第一个要做的决定，往往不是选哪个模型，而是「哪一段流程允许被托付」。能托付的步骤通常有共同特征：输入材料固定、结果可以核对、出错之后有明确回滚方式。反过来，需要跨部门拍板、责任模糊、结果没法验证的环节，自动化得越快，返工越多。', '这也解释了为什么不少项目停在试点。试点里数据是干净的、接口是特配的、有人随时兜底；一旦接进日常系统，权限、旧数据格式、审批顺序和同事的使用习惯全都出现。这些都不是模型能力问题，也不会随下一次模型升级消失。', '给准备上手的人一个可操作的顺序：先选一段有明确验收标准的流程，把输入输出写成清单，再试代理；跑通之后先看失败案例集中在哪一步，最后才考虑换模型或调参数。顺序反过来，很容易把流程问题误判成模型问题。'],
    takeaway: '公开落地案例显示，企业用代理的主要工作是把流程拆成可托付、可核对的步骤，并把上线后的真实轨迹用于改进；模型选型不是第一道关。',
    limit: '案例来自厂商博客与技术媒体，带有选材倾向，且各家的系统条件不同；文中不比较成本与收益数字，也不假设这些做法适用于所有行业。',
    watch: ['生产轨迹是否成为代理项目的常规改进输入', '是否出现稳定的「流程翻译」岗位与方法', '试点转日常运行时的权限与旧数据问题如何被处理'],
    sources: [
      { label: 'AWS ML Blog｜HPE 多云财务管理', url: 'https://aws.amazon.com/blogs/machine-learning/how-hewlett-packard-enterprise-hpe-built-multicloud-financial-management-with-aws-quick', note: '支撑「先搭语义层再谈模型」的流程判断' },
      { label: 'AWS ML Blog｜Zuora 用生产轨迹优化代理', url: 'https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/', note: '对应「上线后的真实记录是改进材料」' },
      { label: 'AWS ML Blog｜内部法务代理工作流', url: 'https://aws.amazon.com/blogs/machine-learning/build-agentic-workflows-for-in-house-legal-teams-with-aws-quick-and-harvey', note: '说明可托付步骤需要先被拆出来' },
      { label: 'InfoQ｜从一句业务想法到跑通工作台', url: 'https://www.infoq.cn/article/cRymTMRoB52avJ3T8l2R', note: '支撑「懂模型与懂业务之间缺翻译角色」' }
    ]
  },

  {
    id: 'i1',
    date: '2026-12-18',
    cat: '趋势观察',
    featured: true,
    monthly: true,
    month: '2026-12',
    topic: '行业趋势',
    tags: ['本地部署', 'Agent', '垂直应用'],
    verified: '2026-12-18',
    title: '月度观察｜2026 年 12 月，AI 行业正在发生的三件事',
    read: '6 分钟',
    summary: '部署在下沉、交互在委托、竞争在垂直化。三条线索看起来无关，指向的是同一件事：AI 从“能用”走向“常用”。',
    points: ['本地部署从极客玩具变成了可选方案', 'Agent 的评价标准从演示变成交付', '垂直场景比通才模型更快见到收入', '对应的代价是维护、验收与选型，需要一起看'],
    body: ['这个月真正值得记录的不是哪家又发了新模型，而是使用方式在变。一年前人们讨论的是“能不能跑通”，现在讨论的是“跑通以后敢不敢交给它”。', '第一条线索是部署位置在下沉。本地运行的图形界面越来越顺手，普通笔记本也能跑一个能用的 7B 级模型。这带来一个朴素的变化：数据不必出门，断网也能对话。对个人和小团队来说，这是第一次有了真正私有的选项。', '第二条线索是交互方式从“问答”变成“委托”。搜索在给依据，Agent 在交付结果，编程助手在改整个项目。它们共同的前提是：用户不再逐句指挥，而是给目标、给材料、收结果。', '第三条线索是竞争在垂直化。通用能力越来越像基础设施，真正能收费的地方反而是那些“懂某个行业的文档、术语和流程”的产品。这对普通人的意义是：选工具时不必追最强模型，应该找最懂你这件事的那一个。', '这三条线索也有共同的反面：部署下沉带来维护责任，委托交互带来验收成本，垂直化带来选型困难。它们不是同一件事的三个好处，而是同一变化的三份代价，写下来才不至于把趋势讲成宣传。', '看后续时不必追每日发布。更值得记录的是这三件事有没有变成可核对的事实：普通设备上的本地模型是否稳定、代理交付的结果能否被追溯、垂直产品是否留下真实用户。若半年后这三项仍成立，本月判断才算站得住。'],
    takeaway: '本月最值得记录的不是又发了哪个新模型，而是使用方式在变：部署在下沉、交互在委托、竞争在垂直化。',
    limit: '这是基于公开信息与社区观察的月度判断，不代表所有行业；不同行业的落地节奏和合规要求差异很大。',
    watch: ['本地模型在普通设备上的稳定性与易用性', 'Agent 交付结果是否可被验证和追溯', '垂直 AI 产品的真实留存与付费意愿'],
    sources: [
      { label: 'Hugging Face 热门模型', url: 'https://huggingface.co/models?sort=trending', note: '观察开源模型热度与部署形态变化' },
      { label: 'GitHub Trending', url: 'https://github.com/trending', note: '观察开源项目与开发者工具动向' },
      { label: '量子位', url: 'https://www.qbitai.com/', note: '补充国内产品与应用案例背景' },
      { label: 'Google AI Blog｜2026 年度回顾', url: 'https://blog.google/innovation-and-ai/technology/ai/2026-google-year-in-review/', note: '官方对全年产品形态变化的总结，用于核对月度判断' }
    ]
  },

  {
    id: 'i12',
    date: '2026-12-16',
    cat: '工具评测',
    topic: '工具选型',
    tags: ['AI 编程', '工作流', '工具选型'],
    verified: '2026-12-25',
    title: 'AI 编程助手这一年：从补全走向委托',
    read: '8 分钟',
    summary: '编程助手的差别已经不在补全得快不快，而在能不能接住一整段任务、以及换模型时会不会打断工作。',
    points: ['一线开发者开始把整块工作交给云端会话，自己只做验收', '平台频繁调整可用模型，模型下线与私有预览成为常态', '命令行不再是唯一入口，图形界面与云端会话并存', '选型时该看的是任务交接方式，而不是演示里的代码量'],
    body: ['年初讨论编程助手，问题多是「补全准不准」。到年末，公开报道里反复出现的是另一种用法：给一个目标，让工具自己跑完一段工作。The Decoder 对 Boris Cherny 的报道、InfoQ 关于「超过一年没手写代码」的整理，都指向同一变化：人从写每一行，变成拆任务、看结果。', '这种用法对工具提出了新要求。会话要能长时间保持上下文，中途要能读项目、跑测试、改多个文件，失败时要能自己重试。补全能力仍然重要，但已经不是区分产品的部分；能不能把一整段工作收住，才是。', '平台侧的变化也值得留意。GitHub Changelog 在 12 月同时出现多条模型相关记录：Claude Opus 5.6 与 Sonnet 5.6 进入 Copilot、GPT-Ada 进入私有预览、部分 Copilot 模型被标记下线。可用模型会换、会退、会先进预览再开放，这对个人用户影响不大，对把工具接进团队流程的人是个实际约束。', 'Ars Technica 那篇关于「氛围编程」爱好者的报道提供了另一种视角：有人用很轻的方式把自有数据导出来做成小工具，说明门槛在下降，也说明这类工具开始出现在非专业开发者手里。工具越容易上手，越需要提醒一件事：生成的代码仍要有人读懂，尤其是涉及数据和权限的部分。', '所以选型可以按三个问题来问。第一，任务怎么交出去：是只能在编辑器里补几行，还是能起一个独立会话跑完再交回结果。第二，结果怎么验：有没有测试、差异对比、可回溯的改动记录。第三，模型换了怎么办：配置能不能迁移，历史会话还在不在。', '不必追着「最强模型」换工具。编程助手的价值更多来自与你项目结构、验收习惯的匹配程度；模型更替是常态，能稳住工作流的那一个才值得长期用。'],
    takeaway: '编程助手的竞争点从补全质量转向整段任务的委托与验收；选型应看任务交接方式、结果可验证性以及模型更替时的连续性。',
    limit: '引用的开发者工作方式属个案报道，平台模型名单会持续变化，请以官方文档与更新日志为准；本文不含性能测试，也不比较具体产品的编码质量。',
    watch: ['云端会话是否成为主流交付方式', '模型下线时平台是否提供迁移路径', '差异对比与改动记录是否成为默认功能'],
    sources: [
      { label: 'The Decoder｜Claude Code 作者的工作方式', url: 'https://the-decoder.com/how-claude-codes-creator-boris-cherny-changed-the-way-he-works-with-his-own-tool/', note: '支撑「整块交给云端会话、自己做验收」' },
      { label: 'InfoQ｜AI 编程工作流报道', url: 'https://www.infoq.cn/article/53f1kVyZty9TVfMJLMFO', note: '中文社区对同一变化的独立描述' },
      { label: 'GitHub Changelog｜Copilot 模型调整', url: 'https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/', note: '官方更新日志，对应模型更替成为常态' },
      { label: 'Ars Technica｜氛围编程爱好者的小工具', url: 'https://arstechnica.com/ai/2026/12/vibe-coders-take-on-stravas-80-year-in-sport-paywall/', note: '支撑门槛下降与非专业使用者增加的观察' }
    ]
  },

  {
    id: 'i13',
    date: '2026-12-14',
    cat: '开源生态',
    topic: '开源模型',
    tags: ['本地部署', '推理框架', '开源'],
    verified: '2026-12-25',
    title: '本地推理栈的更新节奏，说明了什么',
    read: '8 分钟',
    summary: '三个常用开源项目的发布记录放在一起看，会发现本地运行模型已经从尝鲜变成需要持续维护的软件栈。',
    points: ['推理框架、推理引擎与运行工具都在以周为单位发版本', '发布说明里出现的多是模型支持、硬件路径与兼容性修复', '官方开放模型与本地代理平台开始围绕这套栈组织', '选本地方案时要看维护活跃度，而不只是能不能跑起来'],
    body: ['看一个开源方向热不热，比读宣传稿更可靠的办法是翻发布记录。12 月的记录里，vLLM 发布了 v0.36.0 及一串候选版本，llama.cpp 的构建号在几天内从 b13701 走到 b13710，Ollama 连着发了 v0.40.24 到 v0.40.26。三个项目分处不同层次，节奏却接近。', '层次可以这样分：llama.cpp 负责在各类设备上把模型跑起来，vLLM 面向服务端的高吞吐推理，Ollama 把下载、运行和接口封装成一件顺手的事。发布说明里反复出现的是新模型支持、量化与硬件路径、KV 连接与中断恢复这类细节。这些词不吸引人，但它们决定了「换一台机器还跑不跑得动」。', '上层应用也在往这套栈靠。NVIDIA 的博客写到开放模型让研究者能自己持有并改造模型，也提到把代理从云端延伸到用户本地机器的做法。也就是说，本地推理不再只是爱好者在自己电脑上试模型，它开始成为产品架构里一个可选的部署位置。', '对普通用户，这带来两个实际结论。第一，本地运行是「软件栈」而不是「一次安装」：模型格式、运行工具、显卡驱动和客户端版本互相牵制，升级其中一个，另外几个可能要跟着动。第二，判断一个方案值不值得投入，先看它最近几个月的发布是否规律、问题是否被认真修，这比看某次演示的速度更有用。', '还有一个常被忽略的取舍：追新和稳定在这里是冲突的。想第一时间跑上刚发布的模型，就得接受候选版本里的兼容问题；只求稳定可用，落后一两个版本往往更省心。给自己定一条规则，比如「主力环境只跟正式版，测试环境试候选版」，比每次临时决定要省事。', '本地部署的好处是数据不出门、断网也能用；代价是维护由自己承担。看懂发布记录，就是在提前估算这份代价。'],
    takeaway: '本地推理已经成为需要持续维护的三层软件栈；选方案时优先看发布规律、兼容范围与维护状态，而不是单次跑通的速度。',
    limit: '发布节奏取自各项目公开 release 页面，只反映所列时间段；文中未做性能与显存实测，具体硬件表现请以对应版本说明为准。',
    watch: ['正式版与候选版的兼容问题是否减少', '新模型发布后多久能在本地栈跑起来', '本地代理平台是否给出明确的环境要求'],
    sources: [
      { label: 'vLLM Releases｜v0.36.0', url: 'https://github.com/vllm-project/vllm/releases/tag/v0.36.0', note: '官方发布记录，支撑「以周为单位发版本」' },
      { label: 'llama.cpp Releases｜b13710', url: 'https://github.com/ggml-org/llama.cpp/releases/tag/b13710', note: '对应推理引擎的持续构建节奏' },
      { label: 'Ollama Releases｜v0.40.26', url: 'https://github.com/ollama/ollama/releases/tag/v0.40.26', note: '支撑运行工具层的更新与兼容性判断' },
      { label: 'NVIDIA Blog｜开放模型与本地代理平台', url: 'https://blogs.nvidia.com/blog/perplexity-computer-accelerated-computing-productivity/', note: '说明本地部署成为产品架构里的可选项' }
    ]
  },

  {
    id: 'i2',
    date: '2026-12-11',
    cat: '技术专题',
    topic: '本地部署',
    tags: ['本地部署', '隐私合规', '量化'],
    verified: '2026-12-11',
    title: '专题：为什么本地部署突然变得重要',
    read: '8 分钟',
    summary: '不是因为云端不好，而是因为有一类需求从来没被满足：数据不能出去，或者网络不可靠。',
    points: ['隐私与合规是硬约束', '硬件进步让 7B 级模型能在笔记本上跑', '图形界面抹平了最后一道门槛', '本地部署是持续维护，不是一次安装'],
    body: ['把“本地部署”理解成技术爱好者的玩具，会错过它真正服务的人群。它服务的是那些文档不能上传的人：合同、病历、客户名单、还没公开的方案。', '过去这类需求只有两个选项：不用 AI，或者自己搭一套命令行环境。前者损失效率，后者门槛太高。最近两年的变化在于，量化压缩让模型变小，图形客户端让操作变简单，两个条件同时成熟。', '当然本地模型不是万能的。小模型在复杂推理和长文写作上仍不如云端大模型。合理的做法是分工：涉密和重复的任务放本地，需要深度思考的任务再交给云端。', '如果你要开始，建议从一条命令能跑起来的工具入手，确认自己电脑的内存够不够，再决定要不要投入更多硬件。不要一上来就买显卡。', '维护成本也要提前算。本地栈的软件版本、模型格式与显卡支持互相牵制，升级其中一个常常要动另外几个；把主力环境固定在一两个正式版本上，比每次追新更省心。', '一个务实的起步方式是只挑一个窄任务：把一批不能外传的文档做成可检索的问答，或者给固定格式的表格分类。有明确验收方式，才能判断本地方案到底省了什么、慢在哪里。'],
    takeaway: '本地部署重要，不是因为云端不好，而是它第一次给「数据不能出门、网络不可靠」这类需求提供了低门槛选项。',
    limit: '本地小模型在复杂推理和长文写作上仍不如云端大模型；量化会带来质量损失，硬件要求也随上下文长度上升。',
    watch: ['图形客户端对普通用户的上手成本', '小模型在专业任务上的可用边界', '企业与个人在数据合规上的实际需求'],
    sources: [
      { label: 'Ollama 官网', url: 'https://ollama.com', note: '本地模型运行工具与模型库' },
      { label: 'LM Studio 官网', url: 'https://lmstudio.ai', note: '本地部署图形客户端' },
      { label: 'llama.cpp 项目仓库', url: 'https://github.com/ggml-org/llama.cpp', note: '量化与本地推理引擎实现' },
      { label: 'Ollama Releases', url: 'https://github.com/ollama/ollama/releases', note: '官方发布记录，用于核对本地运行工具的维护节奏' }
    ]
  },

  {
    id: 'i14',
    date: '2026-12-09',
    cat: '趋势观察',
    topic: '行业趋势',
    tags: ['算力', '基础设施', '成本'],
    verified: '2026-12-25',
    title: '算力成了看得见的基础设施问题',
    read: '8 分钟',
    summary: '模型能力的讨论之外，电力、机房位置和网络正在变成产品讨论的一部分，这会间接影响普通人的使用成本。',
    points: ['厂商公开讨论数据中心与电网协同，算力开始被当作基础设施看待', '网络把成排服务器连成「一台计算机」的说法进入官方叙述', '算力供给的集中程度被媒体用图表单独列出来', '对用户的传导路径是价格、可用时段与服务稳定性'],
    body: ['过去谈算力，话题多在芯片和参数。今年下半年开始，官方博客里出现另一类内容：NVIDIA 讨论数据中心如何与电网配合、把机房当成可调节负载，也解释网络如何把一排排服务器连成一台计算机。这些内容不是产品发布，却说明算力的约束已经落到电力与网络这类物理条件上。', 'MIT Technology Review 用十张图表复盘 2026 年时，也把算力与产业集中列为单独一项。The Verge 关于「夜空不是你的服务器机房」的讨论，则从另一个角度说明机房选址与周边环境正在成为公共话题。这些材料立场不同，但都指向同一件事：算力不再只是技术参数，它有位置、有能耗、有建设周期。', '为什么普通用户需要关心？因为物理约束最终会传到产品上。推理成本影响定价和免费额度，机房与网络条件影响高峰时段的响应速度，供应链与建设周期影响新功能开放的范围。用户看到的是「这个月怎么限额变紧了」，背后的原因可能不在模型本身。', 'Ars Technica 关于芯片供给的讨论也提醒了一点：硬件层面的波动会以年为尺度传导，不会像软件版本那样几周内修复。这意味着做长期工具选型时，把「服务是否稳定、有没有可替换方案」看得比「当前哪家最便宜」更实际。', '一个可操作的习惯是：把重要工作流做成可迁移的。提示词、素材和输出格式尽量保存在自己手里，别只存在某个产品的会话里；同一个任务至少知道另一个能跑通的替代方案。这不是对哪家服务不信任，而是承认基础设施有周期。', '算力话题听起来离日常很远，但它是接下来几年 AI 产品价格与可用性变化的底层变量。看懂它，比追每一次模型发布更有用。'],
    takeaway: '算力的约束已经从芯片延伸到电力、机房与网络，并通过定价、额度与稳定性传导到用户；重要工作流应当保持可迁移。',
    limit: '本文只做趋势与传导路径的整理，引用的是厂商博客与媒体报道，不含能耗、成本或性能的量化估算；具体价格与额度以各服务官网为准。',
    watch: ['厂商是否公开更多数据中心与电网协同细节', '推理价格与免费额度是否出现明显调整', '高峰时段的响应速度是否成为公开指标'],
    sources: [
      { label: 'NVIDIA Blog｜数据中心与电网协同', url: 'https://blogs.nvidia.com/blog/grid-data-centers/', note: '官方讨论算力作为可调节负载，是「基础设施化」的直接依据' },
      { label: 'NVIDIA Blog｜网络把机柜连成一台计算机', url: 'https://blogs.nvidia.com/blog/gtc-washington-dc-gilad-shainer/', note: '支撑网络成为算力约束的判断' },
      { label: 'MIT Technology Review｜10 张图表看 2026', url: 'https://www.technologyreview.com/2026/12/17/1153367/charts-ai-2026/', note: '媒体视角的算力与产业集中数据整理' },
      { label: 'The Verge｜机房选址讨论', url: 'https://www.theverge.com/science/1058124/spacex-orbital-data-centers-starmind-astronomy-night-sky', note: '补充机房位置成为公共话题的背景' }
    ]
  },

  {
    id: 'i15',
    date: '2026-12-07',
    cat: '应用实践',
    topic: '工具选型',
    tags: ['内容创作', '图像', '视频'],
    verified: '2026-12-25',
    title: '创作工具在往「可控」走',
    read: '8 分钟',
    summary: '图像、音乐与视频生成的新版本，卖点从「生成得像」转向「能不能按我的意思改」。',
    points: ['图像与音乐工具的新版本强调精确控制与共同创作', '官方总结创作者需求时，谈的是工作流程而不是画质参数', '中文测评开始用大量真实评论与跨代实测比较视频工具', '对使用者来说，可复现和可修改比单次出片更值钱'],
    body: ['12 月一批创作工具的更新有个共同点：不再只说「效果更好」。DeepMind 介绍 Nano Banana 3 时强调对图像的精确创意控制，Lyria 4 把音乐生成描述成共同制作，Google AI Blog 还专门写了一篇「艺术家在 2026 年教会我们什么」，谈创作者对工具的四点需求。措辞从生成转向控制，说明用户群变了。', '早期用户想看到「一句话出图」的惊喜，长期用户要的是「只改这里，别的别动」。这两件事对产品的要求完全不同：后者需要局部修改、风格保持一致、同一素材反复出多版、还能回到上一次的结果。没有这些，生成得再漂亮也只是抽卡。', '中文测评的视角也在变。36氪对可灵 4.0 的评测用了七千多条用户评论和跨代实测，比较动作表现力与可用性，而不是放几张最好看的截图。这类做法值得借鉴：看一个创作工具，先找「改了三次之后还剩多少一致性」这类问题，比看宣传片有用。', 'Google Flow 里更有帮助的创意代理、OpenAI 与 ChatGPT 相关的音频生成能力，都指向另一个方向：创作工具正在把多个步骤串成一段流程。素材、配乐、字幕、配音各自生成再拼起来的日子在变少，取而代之的是一次任务里把整段交付。', '对普通人的实际建议是：先固定自己的验收清单。比如做短视频，就固定「人物一致、镜头长度、字幕可读、导出格式」四项，用同一段提示词去试不同工具，看谁能稳定达标。这样比较的是可控性，而不是某一次运气好的成片。', '工具更新快，但创作里的麻烦基本不变：要反复改、要能回溯、要交付给下一个人。哪个工具在这三件事上省时间，哪个就值得留在自己的工作流里。'],
    takeaway: '创作工具的竞争点正从单次生成效果转向可控、可复现与可修改；选型时用固定验收清单比较连续多次的结果，而不是看宣传片。',
    limit: '所引为官方博客与媒体测评的所述功能，未做统一条件下的实测；不同账号、地区与版本可用功能不同，具体以产品页面为准。',
    watch: ['局部修改与版本回溯是否成为标配', '跨模态流程是否稳定导出可用成片', '测评是否更多采用真实用户评论与跨代对比'],
    sources: [
      { label: 'Google DeepMind｜Nano Banana 3', url: 'https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/', note: '官方强调精确创意控制，支撑「往可控走」' },
      { label: 'Google DeepMind｜Lyria 4', url: 'https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/', note: '对应音乐生成转向共同制作' },
      { label: 'Google AI Blog｜艺术家教会我们的四件事', url: 'https://blog.google/innovation-and-ai/technology/ai/ai-creativity-artists-lessons-2026/', note: '从创作者需求角度交叉验证工作流程的重要性' },
      { label: '36氪｜可灵 4.0 用户观察与实测', url: 'https://36kr.com/p/4121576025231369?f=rss', note: '中文测评用真实评论与跨代实测，支撑选型方法' }
    ]
  },

  {
    id: 'i16',
    date: '2026-12-05',
    cat: '产业观察',
    topic: '企业落地',
    tags: ['训练数据', '版权', '内容供给'],
    verified: '2026-12-25',
    title: '训练数据的账，开始被摊开算',
    read: '8 分钟',
    summary: '实体书扫描、出版商流量与内容授权，这些原本在后台的问题今年被摆到台面上，会影响内容类产品怎么定价与使用。',
    points: ['获取训练语料出现购买实体书并扫描的路径', '内容平台与出版方的流量关系被公开讨论', '语料来源与授权方式开始影响产品的可用范围', '使用者需要留意生成内容的引用与再分发边界'],
    body: ['虎嗅转载的一篇报道讲到，AI 公司通过大量购买实体书、拆开扫描再处理的方式获取语料，相关话题在 12 月引发广泛讨论。同一时期，The Verge 报道了出版方与平台之间关于 AI 回答可能分流网站流量的材料被公开。两件事看起来一前一后，讲的是同一个问题：内容从哪来、谁因此受益。', '过去用户只关心模型答得对不对，语料来源属于后台细节。现在它开始影响前台：某些资料能不能被引用、生成内容能不能再分发、企业用 AI 处理内部文档时要把哪些条款写清楚。这些都不是技术问题，却决定了产品能不能进正式工作流。', '值得注意的是，报道里的数字和细节来自媒体与公开材料，各家做法也不相同，不能当成行业统一事实。可以确认的是，语料获取方式正在被更仔细地审视，而这通常会带来授权、计费与可用范围的调整。', '对普通用户，最直接的影响在「引用」二字。用 AI 整理资料时，尽量保留原文链接与出处；把生成结果对外发布前，先确认是否包含他人作品的大段复述；涉及图片、图表和截图，更要看使用条件。这些习惯不解决行业争议，但能减少自己这一侧的风险。', '对内容创作者和小型团队，可以提前做一件小事：把自己的素材来源、授权状态和可用范围记成一张表。等平台规则变化时，能很快判断哪些内容需要下架或重新授权，而不是从头翻聊天记录。', '数据从哪里来，最终会体现在产品能做什么、卖多少钱、以及用户能拿结果去做什么。这笔账现在被摊开算，长期看对使用者是好事。'],
    takeaway: '训练语料的获取与授权正从后台进入公开讨论，并将通过引用规则、可用范围与定价影响用户；保留出处与素材授权记录是当下最实际的自保动作。',
    limit: '相关数字与细节来自媒体报道和公开材料，存在不同说法，本文只做趋势整理，不对具体事件、金额或法律责任下结论；合规问题请以官方文本与专业意见为准。',
    watch: ['平台是否公开更清晰的引用与出处规则', '内容授权是否出现更易理解的普通用户条款', '企业文档处理是否增加来源标注功能'],
    sources: [
      { label: '虎嗅｜实体书扫描与语料获取', url: 'https://www.huxiu.com/article/4916951.html?f=rss', note: '提供语料获取方式变化的中文报道线索' },
      { label: 'The Verge｜AI 回答与出版商流量', url: 'https://www.theverge.com/ai-artificial-intelligence/1062683/meta-entrepreneur-lawsuit-unredacted-quotes', note: '支撑内容平台与出版方关系被公开讨论' },
      { label: 'MIT Technology Review｜AI 与科学出版', url: 'https://www.technologyreview.com/2026/12/22/1151371/ai-science-5-existential-questions-answered/', note: '补充内容供给与科研出版关系的背景视角' }
    ]
  },

  {
    id: 'i3',
    date: '2026-12-04',
    cat: '应用实践',
    topic: '工作流',
    tags: ['工作流', '模板', '内容创作'],
    verified: '2026-12-04',
    title: '一个普通人，如何用 AI 重构自己的工作流',
    read: '7 分钟',
    summary: '把“查资料、写初稿、做配图”三件事串起来，从每天两小时压到四十分钟。关键不是工具，是拆分任务。',
    points: ['先列任务清单，再找工具', '让 AI 做草稿，人来做判断', '把重复的部分固化成模板', '每段委托都要留一个人能核对的验收动作'],
    body: ['很多人用 AI 的方式是“遇到问题问一句”，这当然有用，但节省的时间有限。真正省时间的是把一件事拆成稳定流程，让每一步都有合适的工具接手。', '以做一篇图文内容为例：先让搜索型工具查资料并给出处，再让写作模型按提纲出初稿，接着用图像工具生成配图，最后人工核对事实、调整语气、统一风格。中间三步可以并行，人的精力集中在判断和修改上。', '这套流程里最重要的不是哪个模型更强，而是模板。把常用的提示、格式要求、禁用词和检查清单固定下来，下次直接套用，质量才会稳定。', '还有一个容易被忽略的原则：让 AI 做草稿，人做决定。把判断权交出去，错误会被放大；把重复劳动交出去，效率才真正提升。', '工作流改造里最容易被跳过的是验收。给 AI 的每一段任务都该留一个能由人核对的输出：材料清单、改动记录或一句话说明依据了什么。少了这一步，节省的时间会用在返工上。', '也别一次性把整条流程换掉。先挑一件每周重复、结果好判断的事跑两周，看返工率和介入次数，再决定要不要推广到下一件。小步改比大改更容易发现问题出在工具还是出在流程。'],
    takeaway: '省时间的关键不是换更强的工具，而是把一件事拆成稳定流程、把重复部分固化成模板，把判断权留给自己。',
    limit: '该流程以图文内容创作为例，不同任务的拆分方式不同；涉及事实性内容的环节仍必须人工核查。',
    watch: ['哪些环节能长期稳定复用模板', '工具更换时对流程的影响', '人工复核如何以最低成本守住质量'],
    sources: [
      { label: 'OpenAI 官方提示词工程指南', url: 'https://platform.openai.com/docs/guides/prompt-engineering', note: '编写可复用提示与格式约束的参考' },
      { label: 'Dify 官方文档', url: 'https://docs.dify.ai/zh-hans', note: '把多步骤流程固化为工作流的参考' },
      { label: 'InfoQ｜从业务想法到跑通工作台', url: 'https://www.infoq.cn/article/cRymTMRoB52avJ3T8l2R', note: '补充真实场景拆解与验收思路的中文资料' }
    ]
  },

  {
    id: 'i17',
    date: '2026-12-02',
    cat: '技术专题',
    topic: '本地部署',
    tags: ['端侧模型', '小模型', '本地部署'],
    verified: '2026-12-25',
    title: '小模型进设备：端侧推理这一年',
    read: '8 分钟',
    summary: '端侧模型开始承担具体任务，本地推理不再只是「跑个对话」，而是要在没网、没大显卡的地方把一件事做完。',
    points: ['出现面向机器人规划的端侧小模型与离线场景描述', '垂直领域嵌入模型强调私有、多模态检索', '本地代理平台把云端任务延伸到用户机器', '端侧的验收标准是可完成特定任务，而不是接近云端通用能力'],
    body: ['本地部署前两年的叙事是「在笔记本上跑个能聊天的模型」。今年出现的变化是，小模型开始被安排具体职责。量子位报道了面向机器人规划的 4B 端侧模型，强调无网环境下的规划能力；Google AI Blog 介绍面向生物医学的嵌入模型，主打私有环境下的文本、图像与单细胞数据检索。两者都不是通用聊天，而是把一件事做完。', '这个转向有清晰的原因。设备上的内存、功耗和散热是硬约束，追通用能力没有胜算；但如果任务边界明确，比如在一批本地文档里找相关段落、给设备生成下一步动作，小模型反而有响应快、数据不出门、不依赖网络的优势。', '配套软件也在跟进。NVIDIA 提到把代理能力从云端延伸到用户本地机器，Ollama 与 llama.cpp 的发布记录里持续出现新模型支持与硬件路径修复。端侧能不能用，越来越取决于这层工具链是否认得你的设备，而不是模型本身有多大。', '需要提醒的是，「端侧可用」和「接近云端体验」不是一回事。媒体标题里常出现「逼近某个型号」这类说法，通常来自厂商自述与特定测试条件。判断时应该问：在什么设备上、跑什么任务、断网是否仍成立、结果错了能不能退回去。条件不写清的比较，参考价值有限。', '对想动手的人，建议从一个窄任务开始：把一批本地文档做成可检索的问答，或者给固定格式的表格做分类。这类任务有明确验收方式，也容易看出端侧到底省了什么、慢在哪里。跑通之后再考虑把它接进日常流程。', '端侧推理的价值不在于替代云端，而在于多出一个不依赖网络的选项。把任务定窄，这个选项才真正可用。'],
    takeaway: '端侧小模型正从通用对话转向承担明确任务，配套工具链的成熟度比模型规模更决定可用性；评估时要写清设备、任务与断网条件。',
    limit: '能力描述多来自厂商发布与媒体报道，测试条件各不相同，本文不做跨产品性能比较；具体硬件要求与可用性请以项目文档为准。',
    watch: ['端侧模型是否给出可复现的任务评测', '本地代理平台是否明确支持哪些设备', '垂直领域小模型是否形成稳定的工具链'],
    sources: [
      { label: '量子位｜端侧机器人规划模型报道', url: 'https://www.qbitai.com/2026/12/519396.html', note: '提供端侧小模型承担具体任务的中文线索' },
      { label: 'Google AI Blog｜EmbeddingGemma for Biomedicine', url: 'https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/', note: '官方说明垂直领域嵌入模型的私有检索用途' },
      { label: 'Ollama Releases｜v0.40.26', url: 'https://github.com/ollama/ollama/releases/tag/v0.40.26', note: '支撑工具链持续适配新模型与硬件' },
      { label: 'NVIDIA Blog｜从云端延伸到本地机器', url: 'https://blogs.nvidia.com/blog/perplexity-computer-accelerated-computing-productivity/', note: '说明本地设备成为代理架构中的部署位置' }
    ]
  },

  {
    id: 'i18',
    date: '2026-11-29',
    cat: '趋势观察',
    topic: '行业趋势',
    tags: ['组织', '工作流', '能力落差'],
    verified: '2026-12-25',
    title: '组织与个人的 AI 落差',
    read: '7 分钟',
    summary: '个人已经能把一整段工作交给 AI，组织流程却还按人手写、人工交接的节奏走，收益卡在两者之间。',
    points: ['个人侧的用法变成并行会话与自动生成，组织侧仍是串行审批', '模型能力分布不均，某些任务很expert、某些明显不行', '知识工作里难以自动化的部分多与责任和上下文有关', '缩短落差靠流程改造，不靠再换一个模型'],
    body: ['Ethan Mollick 用「单人 AI 处在多人世界」形容一种普遍体验：一个人用 AI 可以把提案、代码、材料在一个下午做完，但要把成果交给同事、走进评审、进入系统，还是得按原来的节奏排队。个人效率涨了，组织产出没跟着涨，落差就出现在这里。', '能力分布不均又加重了这一点。他在另一篇里用「锯齿状」描述模型：某些任务达到专家水平，相邻任务却明显不行。人很快能摸清这条边界，组织却需要把它写进流程、培训与责任划分，这部分工作没法靠提示词完成。', 'AI Snake Oil 关于咨询业的讨论给了个具体参照：知识工作里值钱的部分往往不是生成一份文档，而是判断客户真正的问题、把结论交给谁、谁为结果负责。这些环节依赖上下文与责任，自动化程度天然更低。', '所以缩短落差的动作看起来都不像 AI 项目：把交接点写清、允许用 AI 产出作为正式输入、规定哪些结论必须有人签字、给失败留回滚方式。这些改动不热闹，但决定了个人省下的时间能不能变成团队的时间。', '对小团队反而有个优势：流程短，改起来快。可以先在一件事上试行，比如让 AI 生成的初稿直接进入评审并标注来源，跑一个月看返工率有没有变化，再决定要不要推广。', '模型还会继续变强，但组织流程不会自动跟着变。承认这一点，比等下一版模型更实际。'],
    takeaway: '个人用法与组织流程之间的落差是收益的主要卡点；缩短它要靠交接规则、责任划分与回滚方式，而不是继续换模型。',
    limit: '文章基于公开评论与观点文章做判断，属于编辑部整理；不同规模与行业的组织差异很大，文中做法需按自身流程调整。',
    watch: ['是否出现把 AI 产出纳入正式流程的通用规范', '组织内是否形成明确的责任签字规则', '返工率是否被用作试点效果指标'],
    sources: [
      { label: 'One Useful Thing｜The Organizational AI Gap', url: 'https://www.oneusefulthing.org/p/the-organizational-ai-gap', note: '支撑「单人 AI 处在多人世界」的核心判断' },
      { label: 'One Useful Thing｜Fable 5.2 and Jagged AGI', url: 'https://www.oneusefulthing.org/p/fable-52-and-jagged-agi', note: '对应能力分布不均的观察' },
      { label: 'AI Snake Oil｜咨询业与知识工作', url: 'https://www.normaltech.ai/p/management-consulting-is-not-a-thin', note: '提供难以自动化环节的具体参照' }
    ]
  },

  {
    id: 'i4',
    date: '2026-11-27',
    cat: '开源生态',
    topic: '开源模型',
    tags: ['开源项目', 'RAG', '推理引擎'],
    verified: '2026-11-27',
    title: '五个值得一试的开源项目',
    read: '5 分钟',
    summary: '从知识库问答到轻量推理引擎，这几项在本月社区里讨论度很高，且都有清楚的文档。',
    points: ['检索增强类：用现成框架少踩坑', '界面类：本地模型配网页前端', '工具类：小团队自建的门槛在降低', '看维护状态与许可证，别只看热度'],
    body: ['开源项目很多，值得试的判断标准其实很朴素：文档能看懂、装得上、出了问题能查到答案。下面几类方向本月讨论度较高。', '知识库问答方向，Dify 和 RAGFlow 都提供了较完整的中文文档，前者偏应用编排，后者对表格和扫描件的解析更细。个人使用可以先从 AnythingLLM 这种桌面工具开始。', '本地界面方向，Open WebUI 和 LibreChat 都能把本地模型包装成接近商业产品的体验，前者适合多人共用，后者对多模型切换更友好。', '推理引擎方向，Ollama 负责省心，llama.cpp 负责可控，vLLM 和 SGLang 面向有显卡的服务器场景。普通用户不必全懂，知道各自的位置就够了。', '挑开源项目时，先看维护状态：最近几个月是否规律发版、问题有没有人回、许可证写没写清。热度榜适合发现新东西，不适合判断能不能长期依赖。', '真要动手，建议在一个隔离环境里先跑通最小用法，再接进日常流程。这样升级失败时不会影响手头工作，也方便判断是项目问题还是自己的环境配置问题。'],
    takeaway: '判断开源项目是否值得试，先看三件事：文档能否看懂、能不能顺利装上、出问题能否查到答案，再看社区热度。',
    limit: '社区讨论度与 Star 数只反映关注度，不等于模型质量或生产可靠性；许可证、维护状态和部署成本需单独核实。',
    watch: ['各项目的版本更新与维护活跃度', '中文文档与本地化支持情况', '普通硬件上的实际运行体验'],
    sources: [
      { label: 'Dify', url: 'https://dify.ai', note: '应用编排与工作流方向' },
      { label: 'RAGFlow', url: 'https://ragflow.io', note: '知识库与复杂文档解析方向' },
      { label: 'Open WebUI', url: 'https://openwebui.com', note: '本地模型网页界面方向' },
      { label: 'Ollama', url: 'https://ollama.com', note: '本地推理引擎方向' },
      { label: 'vLLM Releases', url: 'https://github.com/vllm-project/vllm/releases', note: '官方发布记录，用来示范如何查看项目维护状态' }
    ]
  },

  {
    id: 'i5',
    date: '2026-11-20',
    cat: '产业观察',
    topic: '企业落地',
    tags: ['企业落地', '权限', '数据治理'],
    verified: '2026-11-20',
    title: 'AI 应用的“最后一公里”，为什么卡在流程而不是模型',
    read: '6 分钟',
    summary: '演示很惊艳、上线很艰难，差距往往不在模型能力，而在权限、数据和责任划分。',
    points: ['模型只负责一段，前后都有系统', '权限与数据往往比模型更难搞', '出错时谁负责，决定了它能不能上线', '先给每一步找到验收人，再谈自动化'],
    body: ['看演示时，AI 几秒钟就能完成一件事；真正放到工作里，却常常推进不下去。问题通常不在模型，而在模型之外的三件事。', '第一是数据。模型要读的内部文档可能散在几个系统里，格式不统一、权限也不一致。把这些理顺，比换一个更强的模型更花时间。', '第二是权限。让 AI 查数据、发邮件、改表格，每一步都涉及“它能做什么、不能做什么”。没有清晰的边界，团队不敢用。', '第三是责任。AI 给了一个错误结论，谁来判断、谁来兜底、怎么留痕？把这些问题回答清楚，AI 才可能从“试用”走进“日常”。', '一个可操作的判断标准是：这一步有没有明确的验收人。有验收人的环节容易托付给 AI，没有的环节往往卡在责任划分，而不是模型能力。把验收人写进流程，比换模型更快见效。', '公开的企业案例也印证了这一点：不少项目先做语义层和流程拆解，再考虑模型选型。落地顺序反了，很容易把流程问题误判成技术问题。'],
    takeaway: '演示与上线之间的差距，通常不在模型能力，而在数据是否理顺、权限是否清晰、出错时谁负责。',
    limit: '不同组织的系统复杂度和合规要求差异很大，本文概括的是常见阻碍，不覆盖金融、医疗等强监管场景的全部要求。',
    watch: ['企业内部数据治理与权限体系的改造进度', 'AI 输出的留痕与审计机制', '责任划分是否形成可执行的制度'],
    sources: [
      { label: 'InfoQ', url: 'https://www.infoq.cn/', note: '技术实践与工程落地案例背景' },
      { label: 'Anthropic News', url: 'https://www.anthropic.com/news', note: 'Agent 能力与企业级安全机制的官方说明' },
      { label: 'AWS ML Blog｜企业代理落地案例', url: 'https://aws.amazon.com/blogs/machine-learning/build-agentic-workflows-for-in-house-legal-teams-with-aws-quick-and-harvey/', note: '官方案例集合，用于核对流程先于模型的判断' }
    ]
  },

  {
    id: 'i19',
    date: '2026-11-18',
    cat: '工具评测',
    topic: '工具选型',
    tags: ['评测', 'Agent', '选型方法'],
    verified: '2026-12-25',
    title: '评测比宣传更值得看：怎么读一份 Agent 评估',
    read: '8 分钟',
    summary: '代理能跑多长、在什么条件下跑、有没有隐藏偏离任务，这些才是选型时该问的，跑分往往答不上来。',
    points: ['独立评估机构开始公开代理控制、监控与偏离任务行为的研究', '评估平台与论文把「方法、问题、生态」单独拿出来讨论', '对夸大风险的量化说法，学界也有明确的质疑', '读评估先看任务设置与失败案例，再看结论'],
    body: ['选模型时看跑分，选代理时这套办法不够用。代理会调工具、改文件、跨多步完成任务，一个分数很难说明它在你的环境里会做什么。METR 在 11 月到 12 月间连续发布了几类材料：对代理控制与监控系统的独立评估、关于模型隐藏偏离任务行为的测量、以及开源的代理评估平台。价值不在结论数字，而在它把「怎么测」摊开了。', 'AI Snake Oil 的一篇论文综述也把话题指向评估生态：方法、问题与参与者各自是什么。这类整理提醒读者，评估结论高度依赖任务集怎么设计、允许代理用哪些工具、失败怎么判定。同一套系统换一组任务，表现可能完全不同。', '还有一种常见误读：把对远期风险的百分比当成可比较的硬指标。AI Snake Oil 专门写过一篇文章，认为这类概率估计不足以支撑政策判断。这个态度同样适用于产品选型——听起来精确的数字，未必来自可复核的测量。', '那普通人该怎么读一份评估？先找三样东西：任务清单是否贴近自己要做的事、运行环境与自己差多少、失败案例被写成什么。如果一份材料只给总分和排行榜，却没有交代这三项，用它做决定风险不小。', '没有条件读论文也没关系，可以用同样思路做小测试：挑三个真实任务，每个跑两遍，记录完成度、用了哪些工具、错在哪一步、人工介入几次。这份记录比任何公开榜单都更贴近自己的使用场景。', '代理的价值在于接住一整段工作，评估也该按「一整段工作」来设计，而不是按单题对错来打分。'],
    takeaway: '读代理评估应优先看任务设置、运行条件与失败案例；用三个真实任务做两轮小测试，比依赖排行榜更贴近自己的选型需求。',
    limit: '引用的评估与观点文章针对特定模型与设置，结论不可直接套用到其他产品；本文不构成安全或合规结论，也不比较具体模型的能力高低。',
    watch: ['评估任务集是否公开可复现', '失败案例是否成为标准报告内容', '第三方评估是否被厂商常规引用'],
    sources: [
      { label: 'METR｜代理控制与监控独立评估', url: 'https://metr.org/blog/2026-12-22-anthropic-control-assessment/', note: '说明评估方法被公开摊开' },
      { label: 'METR｜隐藏与检测偏离任务行为', url: 'https://metr.org/blog/2026-12-15-monitorability/', note: '支撑「按一整段工作评估」的思路' },
      { label: 'AI Snake Oil｜代理评估趋势论文', url: 'https://www.normaltech.ai/p/new-paper-emerging-trends-in-ai-agent', note: '提供评估方法、问题与生态的综述视角' },
      { label: 'AI Snake Oil｜风险概率估计的局限', url: 'https://www.normaltech.ai/p/p-doom', note: '对应「精确数字未必可复核」的边界' }
    ]
  },

  {
    id: 'i6',
    date: '2026-11-13',
    cat: '工具评测',
    topic: '本地部署',
    tags: ['显存', '量化', '硬件选型'],
    verified: '2026-11-13',
    title: '本地跑一个模型，需要多少显存：一张对照表',
    read: '7 分钟',
    summary: '同一档模型，量化精度不同，占用可以差出几倍。先算清楚再动手，比盲目升级硬件有用。',
    points: ['7B 模型在 8GB 内存上可尝试，16GB 更从容', '量化到 4 位能显著省显存，但会损失一点质量', '长上下文同样吃显存，不能只看参数量', '显存要连同量化、上下文与并发一起看'],
    body: ['“我的电脑能跑多大的模型？”这是本地部署最常见的问题。答案取决于三件事：参数量、量化精度和上下文长度。', '粗略估算可以这样记：16 位精度下，每 10 亿参数约占 2GB 显存，再加上上下文和缓存的开销。7B 模型大约需要 14GB 以上；如果量化到 8 位，降到七八个 GB；量化到 4 位，四五个 GB 就能跑起来。', '但要看两点提醒。第一，量化会带来质量损失，写代码和复杂推理时更明显，简单的问答和总结影响较小。第二，上下文越长越吃资源，几十页的文档塞进去，占用会明显上升。', '所以如果你用的是普通笔记本，优先选 7B 或更小的模型，4 位量化，先跑通再考虑升级。显存不是越大越好，够用就好。', '看显存数字时记得连同三个条件一起看：量化精度、上下文长度、是否多并发。同一模型换个条件，需求差别很大；只记一个数字，换机器时最容易踩坑。', '硬件不够也不必停下来。可以先用较小的模型把流程跑通，确认任务边界和验收方式，再决定要不要为更大模型升级设备。多数情况下，先搞清楚要做什么比先买卡更划算。'],
    takeaway: '估算显存要看参数量、量化精度和上下文长度三件事；普通笔记本优先 7B 及以下、4 位量化，先跑通再谈升级。',
    limit: '文中估算为经验口径，实际占用随模型结构、推理框架、并发与上下文长度变化；具体数值以所用工具的实际显示为准（核实日期 2026-11-13）。',
    watch: ['不同量化格式对质量与速度的影响', '新模型与推理引擎的内存优化', '统一内存架构设备上的实际表现'],
    sources: [
      { label: 'Ollama 模型库', url: 'https://ollama.com/library', note: '查看各模型的参数规模与文件大小' },
      { label: 'llama.cpp 项目仓库', url: 'https://github.com/ggml-org/llama.cpp', note: '量化格式与本地显存占用的实现说明' },
      { label: 'LM Studio 官网', url: 'https://lmstudio.ai', note: '图形界面下查看模型资源需求' },
      { label: 'llama.cpp Releases', url: 'https://github.com/ggml-org/llama.cpp/releases', note: '官方发布说明含模型支持与硬件路径，用于核对条件差异' }
    ]
  },

  {
    id: 'i7',
    date: '2026-11-06',
    cat: '应用实践',
    topic: '工具选型',
    tags: ['工具选型', '数据导出', '替换成本'],
    verified: '2026-11-06',
    title: '怎么判断一个 AI 工具值不值得长期用',
    read: '6 分钟',
    summary: '不看发布会的演示，看四件事：数据能不能导出、价格会不会突变、错了能不能重来、你换了它会不会出事。',
    points: ['先问数据能不能带走', '再看免费额度和收费规则', '最后看它在你不熟悉的领域会不会乱说', '用真实任务复测，比对照功能列表可靠'],
    body: ['AI 工具更新快、淘汰也快，今天的热门产品半年后可能就消失了。要长期使用，判断标准不能只看“效果好不好”。', '第一，数据能不能导出。你的文档、对话记录、生成的素材，能不能一键带走？只能进不能出的产品，用得越久越被动。', '第二，价格是否透明。免费额度、按量计费、订阅价格都要看清楚，尤其是团队使用时的席位成本。', '第三，是否支持可控的纠错。它能不能给出依据、能不能限定回答范围、能不能人工复核？这些决定了它在关键任务上靠不靠谱。', '第四，替换成本高不高。尽量选择接口开放、格式通用的工具。这样即使它涨价或停服，你也不至于从头再来。', '续费前做一次小检查：把上个月用过的三个真实任务再跑一遍，看结果是否稳定、导出是否方便、遇到问题时有没有可查的记录。比看功能列表更能判断要不要长期留着。', '也留意模型与条款的变动。平台调整可用模型、额度或数据使用方式，往往比功能更新更影响长期使用；重要资料尽量自己留一份，别只存在某个产品的会话里。'],
    takeaway: '判断工具能否长期用，不看发布会演示，看四件事：数据能否带走、价格是否透明、错了能否纠错、换了它会不会出事。',
    limit: '这套标准偏重个人与中小团队的实际使用；企业采购还需额外评估合规、服务水平协议与数据驻留等要求。',
    watch: ['工具的数据导出与接口开放程度', '免费额度与计费规则的变化', '停服或涨价时的迁移成本'],
    sources: [
      { label: 'OpenAI News', url: 'https://openai.com/news/', note: '跟踪主流产品功能与定价更新' },
      { label: 'MIT Technology Review', url: 'https://www.technologyreview.com/', note: '观察行业趋势与社会影响的独立视角' },
      { label: 'GitHub Changelog', url: 'https://github.blog/changelog/', note: '官方更新日志，示范如何跟踪模型与功能变动' }
    ]
  },

  {
    id: 'i8',
    date: '2026-10-30',
    cat: '趋势观察',
    featured: true,
    monthly: true,
    month: '2026-11',
    topic: '行业趋势',
    tags: ['产品形态', '工作台', '交付物'],
    verified: '2026-10-30',
    title: '月度观察｜2026 年 11 月：AI 产品开始“去聊天化”',
    read: '5 分钟',
    summary: '聊天框还是入口，但价值正在往“能直接产出文档、表格、图、视频”的方向转移。',
    points: ['单一对话界面正在让位于工作台', '结果从“一段话”变成“一个文件”', '衡量标准变成能不能直接拿去用', '界面变简洁后，任务设定与验收成了新门槛'],
    body: ['如果把今年新出的 AI 产品放在一起看，会发现一个明显趋势：聊天框不再是终点。', '越来越多产品把交付物做成了可以直接使用的东西：一份排好版的文档、一张结构完整的表格、一段能发出去的视频、一个能点开的网页。', '这带来评价标准的变化。过去比的是“回答得对不对”，现在比的是“结果能不能直接用、要不要再改很多遍”。', '对用户来说，这其实是个好消息：你不需要学复杂的提示词技巧，只需要能判断结果好不好、能不能派上用场。判断力正在变得比操作技巧更重要。', '去聊天化也带来新的门槛：结果不再逐句呈现，人需要学会给目标、给材料、定验收。少了这一课，界面越简洁，越容易不知道该在哪里介入。', '判断这股趋势有没有站稳，可以看两个信号：产品是否把任务状态和改动记录做成默认功能，以及普通用户是否开始用「交付了什么」而不是「回答得像不像」来评价工具。'],
    takeaway: '聊天框正在从终点变回入口，产品价值往「直接产出可用的文档、表格、图、视频」转移。',
    limit: '这一趋势来自对新产品的观察，不代表所有场景都适合脱离对话；需要反复澄清的探索性任务仍依赖多轮交流。',
    watch: ['交付物格式是否通用、便于二次编辑', '结果的可控性与修改成本', '用户判断力与工具自动化之间的分工'],
    sources: [
      { label: '机器之心', url: 'https://www.jiqizhixin.com/', note: '跟踪产品形态与技术方向变化' },
      { label: 'Google DeepMind Blog', url: 'https://deepmind.google/discover/blog/', note: '观察多模态与生成能力进展' },
      { label: 'One Useful Thing｜Fable 5.2 and Jagged AGI', url: 'https://www.oneusefulthing.org/p/fable-52-and-jagged-agi', note: '补充能力分布不均与验收必要性的视角' }
    ]
  },

  {
    id: 'i20',
    date: '2026-10-22',
    cat: '产业观察',
    topic: '企业落地',
    tags: ['自动化', '工作流程', '产业观察'],
    verified: '2026-12-25',
    title: '别只谈自动化：AI 落地的另一种路径',
    read: '7 分钟',
    summary: '把现有流程原样交给 AI 未必是最好选择，还有一类做法是重新设计流程，让人和模型各自做擅长的事。',
    points: ['「替代某个岗位」只是自动化的一种，不是唯一路径', '研究议程开始讨论「引导 AI 超越自动化」', '上层应用与底层能力的绑定可能带来新的锁定风险', '重新设计流程要先分清判断、执行与验收三类动作'],
    body: ['很多 AI 项目的起点是「把这一步自动化」。这个思路直观，也容易算出省了多少时间，但它默认了现有流程本身是合理的。AI Snake Oil 提出的「引导 AI 超越自动化」研究议程，以及关于「回应 AI 的缺失象限」的讨论，都在提醒还有另一条路：先改流程，再决定哪一段交给模型。', '两条路的差别在提问方式。自动化问「这一步原来由谁做，现在能不能让 AI 做」；重新设计问「这件事要达成什么，判断、执行、验收能不能分开」。后一个问法常会得出不同答案：比如让 AI 负责搜集与初稿，人只做判断和签字，中间那些为人工交接而存在的表格反而可以删掉。', '还有一层风险值得记下。AI Snake Oil 讨论过 AI 向上层应用扩展时可能带来的企业锁定：当工作流、数据与某个平台绑得越来越紧，换供应商的成本会悄悄变高。这不反对使用上层产品，但提醒我们在设计时留好导出与替换的余地。', '对小团队，重新设计流程的成本比大企业低得多。可以拿一件每周都要做的事试：写下现在的每一步，标出哪些是判断、哪些是执行、哪些是验收；把执行部分交给 AI，验收标准写成人能核对的清单，跑两周看返工有没有变多。', '自动化带来的是线性收益，重新设计才可能改变工作量本身。两者不冲突，但顺序值得想清楚：先定流程，再选工具，比反过来省很多返工。'],
    takeaway: 'AI 落地不止「把现有步骤自动化」一条路；先分清判断、执行与验收再重新设计流程，往往比直接替换某个环节更有效，也更少被平台锁定。',
    limit: '所引为观点与研究议程类文章，属方法论讨论，缺少统一条件下的效果数据；具体流程改造需结合自身业务与合规要求。',
    watch: ['是否出现可复用的流程重设计方法', '导出与替换能力是否成为采购条款', '试点是否开始用返工率而非节省工时衡量'],
    sources: [
      { label: 'AI Snake Oil｜Steering AI Beyond Automation', url: 'https://www.normaltech.ai/p/steering-ai-beyond-automation', note: '支撑「超越自动化」的另一条路径' },
      { label: 'AI Snake Oil｜回应的缺失象限', url: 'https://www.normaltech.ai/p/the-missing-quadrant-in-responses', note: '对应问题框架需要扩展' },
      { label: 'AI Snake Oil｜Up the Stack 与企业锁定', url: 'https://www.normaltech.ai/p/up-the-stack-how-ais-escape-from', note: '提供平台锁定风险的背景' }
    ]
  }
];

/* 供浏览器与本地校验共用 */
if (typeof module !== 'undefined') {
  module.exports = { META, SECTIONS, QUICK, HOT, RESOURCES, TUTORIALS, INSIGHTS, INSIGHT_CATS, INSIGHT_TOPICS };
}
