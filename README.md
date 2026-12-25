# AI 探索站

给普通人的 AI 工具与资源地图：按“你想干什么”组织入口，每个资源都标清费用、可用地区、开放属性和上手门槛，另有自动聚合的 AI 资讯、分步操作教程（含可复制指令与视频）与编辑部观察。

- 纯静态站点（HTML + CSS + 原生 JavaScript），无框架、无构建步骤、无外部字体与 CDN 依赖
- 双击 `index.html` 即可预览；上传到任意静态托管即可上线
- 路由使用哈希：`#/` 首页、`#/s/<栏目>` 栏目页、`#/p/<页面>` 说明页、`#/t/<教程>` 教程详情页、`#/i/<观察>` 行业观察文章页、`#/r/<资源>` 资源详情页、`#/n/<资讯>` 资讯详情页。**所有长内容均为整页路由，站内不使用详情抽屉**
- 当前在线地址：<https://www.armxlq.chat/>（腾讯云 EdgeOne Pages 托管）· 仓库：<https://github.com/forlinux-xlq/AITlase>

---

## 一、目录结构

```
AI-web/
├─ index.html               首页骨架、SEO/OG/JSON-LD 元信息、页脚、无脚本回退内容
├─ 404.html                 独立 404 页（用站点绝对地址，任意路径深度/子路径部署都可用）
├─ .nojekyll                GitHub Pages 用：跳过 Jekyll，按原样发布静态文件
├─ .gitignore               忽略依赖、日志、系统文件与 .workbuddy
├─ favicon.svg / favicon.ico / site.webmanifest
├─ robots.txt / sitemap.xml （部署前需替换 __SITE_URL__，或用脚本写入）
├─ _headers                 Netlify / Cloudflare Pages 的缓存与安全响应头
├─ edgeone.json             EdgeOne Pages：免构建配置（跳过安装/构建、根目录输出）与安全/缓存响应头
├─ css/style.css            全站样式（浅色 / 深色 / 响应式 / 说明页 / 404）
├─ js/
│  ├─ site.js               站点配置：域名、反馈邮箱、备案号、仓库地址、可选统计（上线前填写）
│  ├─ theme-init.js         首屏前确定深浅色，避免闪烁
│  ├─ data.js               资源、栏目、教程、行业观察（人工维护）
│  ├─ news.js               资讯数据（脚本自动生成，勿手改）
│  ├─ pages.js              关于 / 收录标准 / 免责声明 / 隐私说明 / 反馈页正文
│  ├─ app.js                路由、渲染、搜索、筛选、整页详情、主题
│  └─ sources.js            内部信源素材数据（A/B/C/D 分级，供行业观察选材；前台不加载、不展示）
├─ assets/                  图标、分享封面、Hero 与教程配图（webp/png）
├─ docs/                    内部编辑工作台文档（信息源目录与编辑自检清单，不发布到前台）
└─ scripts/
   ├─ set-domain.mjs        写入域名 / 邮箱 / 备案号，并同步各文件中的站点地址
   ├─ update-news.mjs       抓取公开 RSS，重新生成 js/news.js
   └─ check-links.mjs       批量巡检全部资源外链
```

---

## 二、上线前请完成这 5 件事

> 需要 Node.js 18+（仅用于运行脚本，不是运行网站的前提）。

### 1. 填站点配置（必须）

```bash
node scripts/set-domain.mjs https://你的域名 \
  --email 你的反馈邮箱 \
  --icp "京ICP备12345678号-1" \
  --police "京公网安备 11010102000001号" \
  --repo "https://github.com/你的账号/仓库名"
```

也可以直接编辑 `js/site.js`。脚本会把 `index.html`、`404.html`、`robots.txt`、`sitemap.xml` 里的 `__SITE_URL__` 全部替换掉；以后换域名重新运行即可（会自动识别旧地址并整段替换，包括子路径）。

- **域名**：用于 canonical、Open Graph、JSON-LD、sitemap，必须填正式 HTTPS 域名
- **邮箱**：显示在页脚与反馈页；留空时反馈页/隐私页的 `{{email}}` 会自动回退到 `--repo` 指向仓库的 Issues 页面（不会出现“尚未配置”字样）
- **仓库地址**（`--repo`）：已预填本仓库；用于无邮箱时的反馈回退
- **ICP 备案号**：服务器在中国大陆必须完成 ICP 备案并展示在页脚（工信部要求）；同时页面底部会链接到 `beian.miit.gov.cn`
- **公安备案号**：如已办理联网备案，填在 `--police`
- **统计**：`--analytics "百度统计id"` 留空则页面**不加载任何第三方脚本**

### 2. 更新资讯（建议）

```bash
node scripts/update-news.mjs
```

抓取配置中的 10 个公开 RSS 源（量子位、36氪、InfoQ、OpenAI News、Google AI Blog、Simon Willison、TechCrunch AI、MIT Tech Review、Ars Technica AI、AWS ML Blog），按确定性规则评分、去重与配额平衡后生成 `js/news.js`，并在页面显示“资讯更新”日期。**已配置每天自动更新**（GitHub Actions），一般不需要手动跑（见第六节）。

### 3. 巡检外链（建议，每季度一次）

```bash
node scripts/check-links.mjs
```

- 输出 `OK / BLOCKED（反爬待确认）/ BROKEN（需处理）`，有 BROKEN 时退出码为 1
- 对于 `BROKEN`：到对应官网确认新域名，改 `js/data.js` 里的 `url`；产品已停运则删除该条目
- 对于 `BLOCKED`（403/429 等）：多为 Cloudflare 等反爬策略，用浏览器手动打开确认即可，不一定是坏链

### 4. 部署上线

上传整个目录到静态托管即可（详见第三节）。确认：

- 通过 `https://` 访问，证书有效
- 直接访问任意不存在的路径（如 `/abc`）能显示 `404.html`
- `https://你的域名/robots.txt`、`/sitemap.xml`、`/assets/og-cover.png` 可正常访问

### 5. 提交收录

- 百度搜索资源平台 / 必应网站管理员工具 / Google Search Console 提交 `sitemap.xml`
- 用微信、微博、飞书等分享一次首页，检查分享卡片标题与封面（`assets/og-cover.png`）是否正常
- 由于站内使用哈希路由，搜索引擎主要收录首页与 404 页；各栏目与说明页作为站内视图存在（这是纯静态部署、任意平台可用的取舍）

---

## 三、部署方式

| 平台 | 做法 | 注意 |
|---|---|---|
| 腾讯云 COS / 阿里云 OSS + CDN | 上传全部文件，开启静态网站托管与 CDN | 需配置 404 页为 `404.html`；中国大陆加速域名需 ICP 备案；CDN 可参考 `_headers` 配置响应头 |
| Cloudflare Pages / Netlify | 连接 Git 仓库或直接拖拽目录 | 自动读取 `_headers`；无需构建命令，输出目录填 `/` |
| Vercel | 导入目录，Framework 选 Other | 静态响应头需改写为 `vercel.json`（可参考 `_headers` 内容） |
| GitHub Pages | 推送到仓库 → Settings → Pages → Deploy from a branch → `main` / `(root)` | 无需构建；已含 `.nojekyll`；元信息与 `404.html` 已按 `用户名.github.io/仓库名/` 子路径配置好（当前即此方式）；不支持 `_headers`，CSP/缓存头在 Pages 上不生效（不影响功能） |
| 腾讯云 EdgeOne Pages | 项目设置 → Git 管理 → 重新关联 `forlinux-xlq/AITlase`（`main`）；仓库内 `edgeone.json` 自动指定免构建与响应头 | 域名 `www.armxlq.chat` 沿用原项目的自定义域名；`_headers` 在 EdgeOne 不生效，改由 `edgeone.json` 提供同等规则 |
| 自建 Nginx | 把目录作为 `root`，`try_files $uri $uri/ /404.html` | 参考下方配置 |

Nginx 参考（安全响应头与缓存）：

```nginx
server {
  listen 443 ssl http2;
  server_name ai.example.com;
  root /var/www/ai-web;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }
  error_page 404 /404.html;

  add_header X-Content-Type-Options nosniff always;
  add_header X-Frame-Options SAMEORIGIN always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;
  add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always;
  add_header Content-Security-Policy "default-src 'self'; script-src 'self' https://hm.baidu.com; style-src 'self'; img-src 'self' data: https://hm.baidu.com; font-src 'self'; connect-src 'self' https://hm.baidu.com; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'self'" always;

  location /assets/ { expires 30d; add_header Cache-Control "public, immutable"; }
  location /css/    { expires 5m; add_header Cache-Control "public, max-age=300"; }
  location /js/     { expires 5m; add_header Cache-Control "public, max-age=300"; }
  location = /index.html { expires -1; }
}
```

> 如果没有启用百度统计，可以把 CSP 里的 `https://hm.baidu.com` 删掉；如果以后接入其他统计或字体，需要同步放行对应域名。

> **发布后用户仍看到旧样式/旧图标？** 这是浏览器或 CDN 缓存造成的。本站的缓存约定：
> - `index.html` 里 CSS/JS 的引用带 `?v=YYYYMMDDx` 版本号（`404.html` 同步）；改了 `css/style.css` 或任一 `js/*.js` 后，把两处 `?v=` 一起改成新值再提交，可立即绕过缓存
> - CSS/JS 的 `Cache-Control` 为 5 分钟（`edgeone.json` / `_headers` / Nginx 示例），`js/news.js` 每天自动更新后最迟 5 分钟生效
> - `assets/` 走 30 天长缓存，所以**换图必须换文件名**（例如从 `tutorial-1.webp` 换成 `tutorial-1.v2.webp`），不要覆盖旧文件
> - 极端情况下让访客 Ctrl+F5 强制刷新一次即可

---

## 四、内容怎么维护

### 资源（`js/data.js` → `RESOURCES`）

```js
{ id: 'ollama', name: 'Ollama', en: 'Ollama', type: 'local', cat: '运行与推理引擎',
  pitch: '一句话说清它是什么。', scene: '什么情况下用得上。',
  url: 'https://ollama.com', fee: '免费', open: '开源', region: '国内', lang: '中文',
  tags: ['本地', '运行'], verified: '2026-12', why: '编辑推荐理由（可选）。' }
```

- `type` 决定它出现在哪个栏目：`tool` / `model` / `agent` / `local`
- `fee` 只能四选一：`免费`、`免费+付费`、`按量付费`、`付费`
- `region` 只能：`国内` / `国际`；`open`：`开源` / `部分开源` / `闭源` / `商业`
- `verified` 填最近核验月份（`YYYY-MM`），页脚“资源核验”取全部资源中的最新值
- 首页“全部 N 个资源”、栏目计数、筛选选项、页脚日期都会自动更新，不需要改 HTML
- 当前无重复 id 校验脚本；改完可跑 `node scripts/check-links.mjs` 顺便确认数据可被解析、URL 合法

### 资讯（`js/news.js`）

由 `scripts/update-news.mjs` 自动生成。增删来源改脚本顶部的 `FEEDS` 数组：`source` 名称、`url` RSS 地址、`max` 每源最多条数、`lang` 摘要截断长度、`weight` 来源基础权重、`filter` 关键词过滤（`titleOnly: true` 表示只看标题）。编辑规则为纯确定性规则（时效/内容信号评分、营销与软文降权、URL/标题/同系列/词元相似度去重、单源/单标签/中英配额），**不调用大模型、不生成主观文案**，输出仍只有标题、来源原摘要截断与外链。可调参数：`--limit`、`--timeout`、`--max-age`、`--min-score`、`--per-source`、`--per-tag`、`--dry-run`（只预览不写文件）。抓取失败会自动重试，全部失败时不覆盖旧文件。

### 教程 / 行业观察（`js/data.js`）

- 教程字段：`id / no / title / minutes / level / updated / summary / audience / prep / outcome / tools[] / steps[] / pitfalls[] / docs[] / videos[] / videoSearch`
  - 每个 `step`：`h` 标题、`p[]` 段落、`p2[]` 补充段落（渲染在列表/代码之后）、`list[]` 要点、`code[{ label, text }]` 可复制代码块、`tip` 小贴士、`check` 做完检查
  - `tools[]` 填 `RESOURCES` 的 id，教程页会渲染成直链资源详情页的入口；`docs[]` / `videos[]` 为 `{ label, url }`（视频可加 `src` / `meta`）；`videoSearch` 是 B 站搜索关键词
  - 教程详情页路由为 `#/t/<id>`；新增教程会自动出现在列表、首页（前 5 个）、搜索索引和上下篇导航里
- 观察字段：`id / date / cat / topic / tags[] / verified / title / read / summary / points[] / body[] / takeaway / limit / watch[] / sources[]`，可选 `featured / monthly / month`
  - `cat` 只用六类之一，`topic` 只用 `INSIGHT_TOPICS` 中已有值；`sources[]` 每条含 `label / url / note`，至少 2 条且优先含 1 条 A 级一手源
  - 当前 20 篇（2026-12 为 12 篇），按每月 10~20 篇的节奏人工维护；选材依据见 `docs/行业观察-信息源目录与编辑自检清单.md`，发布前照第二部分清单逐条核查，**不设自动写稿或自动发布通道**
- 资源详情页里的“相关教程”由 `js/app.js` 的 `TUT_BY_TYPE`（按资源类型）决定
- 新增教程或观察会自动出现在列表、首页（前 5 个）和搜索索引里；若要出现在首页固定推荐位，需在 `app.js` 的 `HOME_TOOLS` / `HOME_AGENTS` / `TUT_CARD` 中补充

### 说明页（`js/pages.js`）

每页由若干 `blocks` 组成，支持 `h` 标题加 `p` 段落、`ul` 无序列表、`ol` 有序列表；正文里的 `{{email}}` 会自动替换成 `SITE.email`。

### 修改后自查

1. `node --check js/app.js && node --check js/data.js && node --check js/pages.js`（语法）
2. 在浏览器打开首页、每个栏目、搜索框输入两三个词、点开一条资源/教程/资讯、打开“隐私说明”与一个不存在的地址
3. 有条件时检查手机宽度（390px）和深色模式

---

## 五、已实现的发布级细节

- **SEO**：title / description / keywords / canonical、Open Graph、Twitter Card、JSON-LD（WebSite + Organization + WebPage）、`robots.txt`、`sitemap.xml`、语义化标题层级；栏目与说明页会动态更新 `document.title` 与描述
- **分享**：1200×630 封面 `assets/og-cover.png`、站点图标（SVG / ICO / apple-touch-icon / 192 / 512）
- **无障碍**：跳过导航链接、`aria-current` 导航状态、整页详情的语义化分节与页内目录（跳转目标可聚焦）、搜索 `aria-expanded / aria-controls / role="listbox" / role="option" / aria-activedescendant` 与结果播报、可见 `:focus-visible` 焦点环、`prefers-reduced-motion` 降低动效、表单与按钮均有可读标签
- **对比度**：正文与元信息文字在浅色/深色下均按 WCAG AA 调整（约占位符、来源小字、按钮白字等）
- **安全**：外链统一 `rel="noopener noreferrer"`、所有动态内容经 `esc()` 转义、无内联事件处理器、`_headers` 提供 CSP 与安全响应头；不加载第三方字体与图片
- **健壮性**：RSS 抓取失败重试且不全量覆盖、搜索处理中文输入法组合态、主题在首屏前确定避免闪烁、无 JS 时展示静态入口列表、站内非法路由显示 404 视图；未配置邮箱时反馈渠道自动回退到 GitHub Issues
- **移动端**：760px 断点改为横向栏目导航 + 单列卡片；修复了此前手机端隐藏最后一张教程卡的问题
- **文章阅读排版**：整页文章（教程 / 行业观察 / 资源 / 资讯）正文 16px、行高 1.9，段距 16px、节标题 21px、页头标题 28–40px，移动端正文仍保持 16px；页面宽度与栏位沿用原布局（1060px，左侧目录 208 + 主栏）。字号与行高基准对齐 InfoQ 中文技术媒体（其正文 16px / 行高 1.875）
- **教程详情页**：`#/t/<id>` 独立阅读页——左侧粘性目录（`data-goto` 页内跳转，不污染 hash 路由）、步骤编号、可复制代码/提示词块（失败时回退 `execCommand`，附 `aria-live` 播报）、小贴士与“做完检查”标注、常见翻车点、官方文档与视频（无固定视频时给 B 站搜索兜底）、上下篇导航；列表页与首页教程卡直接链到详情页
- **行业观察文章页**：`#/i/<id>` 复用教程详情页的整页窗口布局（面包屑、标题与信息时效、两栏结论/须知、左侧粘性目录、右侧分节正文、参考资料与相关阅读、上下篇导航）；栏目页支持六类固定分类、月份归档、专题三级筛选与月度精选置顶，列表卡、首页卡与搜索结果均直链文章页
- **资源详情页**：`#/r/<id>` 同一套整页布局——资源档案（费用/开放属性/地区/语言/核验日期/平台支持）、官网跳转、标签、相关教程、相似资源与同栏目上下篇导航；资源列表行、教程里的“会用到”与搜索结果均直链此页
- **资讯详情页**：`#/n/<id>` 同一套整页布局——内容提要、来源信息（发布日期/来源媒体/标签/资讯库更新时间）、阅读原文、同期资讯与上下条导航；首页、资讯栏目页和搜索结果均直链此页。RSS 只做索引与跳转，不转载全文

---

## 六、资讯自动更新（已配置）

由 `.github/workflows/news.yml` 负责：**每天多次轮询、当天第一次命中即更新**——执行 `node scripts/update-news.mjs`，`js/news.js` 有变化就自动提交并推送到 `main`，随后 GitHub Pages 自动重建、EdgeOne Pages（已开 Git 自动部署）自动发布。无需手动操作。

- **手动立即跑一次**：仓库 → Actions → 左侧「每日更新 AI 资讯」→ 右上角 Run workflow（可勾选 `force` 忽略当日已更新检查）；或本地 `node scripts/trigger-news.mjs`（脚本自动读取本机 Git 凭据，不需要明文 token）
- **跑完怎么看结果**：Actions 里看日志；部署生效后刷新网站，资讯列表上方“最近更新于”的日期会变成当天
- **为什么是全天 8 个时间点**：GitHub Actions 的 `schedule` 官方定位就是 "best effort"，高负载时段（尤其 UTC 00:00–02:00 大量任务堆在整点）会延迟数小时甚至整天漏跑。实测 2026-12-23 两个 cron 各延迟约 6 小时，2026-12-24 原有 4 个 cron 全部未生成运行记录。因此改为**避开整点、分散全天**的 8 个轮询点：北京时间 `08:07 / 09:23 / 10:47 / 12:11 / 14:17 / 16:29 / 18:41 / 20:53`（UTC `7 0`、`23 1`、`47 2`、`11 4`、`17 6`、`29 8`、`41 10`、`53 12`）。配合“今日已更新则跳过”守卫，只有当天第一个真正触发的点会抓取和提交，其余点约 10 秒即跳过，不产生重复提交、几乎不消耗额度
- **完全不依赖 GitHub 定时器的兜底**：工作流还监听 `repository_dispatch`。任何外部定时器都可以主动触发，不受 GitHub 排队影响：
  ```
  POST https://api.github.com/repos/forlinux-xlq/AITlase/dispatches
  Authorization: Bearer <fine-grained PAT>
  {"event_type": "update-news"}
  ```
  可选定时器：Cloudflare Worker 的 Cron Trigger（免费额度大、最稳）、腾讯云 SCF 定时触发、cron-job.org，或 Windows 计划任务每天调用 `node scripts/trigger-news.mjs`。**注意**：把 PAT 交给第三方服务属于对外授权，建议用只授予该仓库最小权限的 fine-grained token；本机计划任务优先用脚本读取 Git 凭据，token 不出本机
- **本机计划任务示例**（Windows，每天北京时间 08:10，电脑需开机联网）：
  ```
  schtasks /create /tn "AI探索站-资讯更新" /sc daily /st 08:10 /tr "\"C:\Program Files\nodejs\node.exe\" \"D:\AI-web\scripts\trigger-news.mjs\""
  ```
- **权限要求**：仓库 Settings → Actions → General → Workflow permissions 需要允许 `Read and write permissions`（工作流里已声明 `contents: write`；若管理员策略设了只读，推送会被拒，日志会有 403）
- **抓取失败时**：某来源失败自动重试 2 次且不影响其他来源；全部失败则 workflow 报错、不覆盖旧 `news.js`（页面继续展示上一次数据）
- **想改频率**：改 `news.yml` 里的 cron；想改来源：改 `scripts/update-news.mjs` 的 `FEEDS`
- **已在 CI 之外**：本地仍可手动运行 `node scripts/update-news.mjs` 预览效果；部分站点对海外 IP/数据中心 IP 有风控，若某个源在 Actions 长期失败，可把该源降权或移除并补充海外源

---

## 七、已知限制与后续可选项

- **哈希路由**：浏览器兼容性最好、任意静态托管免配置，但对 SEO 不如独立 URL。若后续内容明显增多，可改为每个栏目独立 HTML（或引入轻量预渲染），再把 sitemap 扩展为多 URL
- **资源数据与代码同仓库**：没有后台 CMS；改内容需要编辑 `js/data.js` 后重新部署。量级继续增长时可把 `data.js` 换成 `fetch('data/resources.json')`
- **费用/地区会变化**：`verified` 字段与页脚“资源核验”只是最近一次人工核对时间，不是实时事实；页面上已多处提示以官网为准
- **资讯版权**：标题、摘要与链接来自公开 RSS，版权归原作者与来源媒体；仅保存短摘要并引导跳转原文。若来源方要求下架，删除 `js/news.js` 对应条目并从那 `FEEDS` 移除即可
- **外链巡检受网络环境影响**：脚本从你的机器或 CI 发起请求，目标站可能对海外 IP、数据中心 IP 有不同策略；`BLOCKED` 项请人工确认
- **不需要构建**：没有 `package.json` 与依赖树，因此也不存在依赖漏洞问题

---

## 八、许可与致谢

- 页面代码可自由修改用于你自己的站点
- 资源名称、Logo 与商标归各自权利人所有，本站仅作索引与说明
- 资讯来源：量子位、36氪、InfoQ、OpenAI News、Google AI Blog、Simon Willison、TechCrunch AI、MIT Tech Review、Ars Technica AI、AWS ML Blog 的公开 RSS
