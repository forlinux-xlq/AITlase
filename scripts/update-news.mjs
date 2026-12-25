#!/usr/bin/env node
/* ==========================================================================
   AI 探索站 · 资讯自动更新脚本（编辑化改造版）
   --------------------------------------------------------------------------
   零依赖（Node 18+ 自带 fetch）。抓取公开 RSS / Atom 源，生成 js/news.js。
   用法：
     node scripts/update-news.mjs
     node scripts/update-news.mjs --limit 24 --timeout 20000
     node scripts/update-news.mjs --dry-run            # 只预览挑选结果，不写文件
     node scripts/update-news.mjs --max-age 7 --min-score 14

   编辑规则（借鉴 Horizon 的「多源 + 评分 + 去重 + 配额平衡」，全部为确定性规则，
   不调用大模型、不生成任何主观文案）：
     1. 多源并行抓取，单源失败自动重试 2 次，不影响其余来源；全部失败保留旧文件。
     2. 按来源权重、时效、内容信号与营销噪声打分，过滤低质条目。
     3. 规范化 URL / 标题 + 同系列前缀 + 词元相似度三重去重。
     4. 单源上限、单标签上限、中英文配比三重配额，防止某一来源或话题刷屏。
     5. 输出契约不变：只保存标题、来源原摘要截断、来源、日期与原文外链，
        版权归原作者所有；本站仅作索引与跳转，不转载全文、不输出 AI 文案。
   ========================================================================== */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'js', 'news.js');

const args = process.argv.slice(2);
function argValue(name, fallback) {
  const i = args.indexOf(name);
  return i > -1 && args[i + 1] ? args[i + 1] : fallback;
}
const TOTAL_LIMIT = Number(argValue('--limit', 24));
const TIMEOUT = Number(argValue('--timeout', 20000));
const MAX_AGE_DAYS = Number(argValue('--max-age', 7));
const MIN_SCORE = Number(argValue('--min-score', 18));
const PER_SOURCE = Number(argValue('--per-source', 4));
const PER_TAG = Number(argValue('--per-tag', 8));
const CONCURRENCY = Number(argValue('--concurrency', 4));
const DRY_RUN = args.includes('--dry-run');

const AI_FILTER = /AI|人工智能|大模型|智能体|Agent|算力|LLM|Gemini|OpenAI|Anthropic|Claude|GPT|DeepSeek|Qwen|Kimi|具身|自动驾驶|生成式|多模态|机器人.*(模型|智能)|芯片.*(AI|算力)/i;
const TECH_FILTER = /AI|人工智能|大模型|智能体|Agent|算力|芯片|模型|LLM|OpenAI|Anthropic|Claude|Gemini|GPT|Bedrock|SageMaker|machine learning|deep learning|neural|generative/i;

/* 来源表：weight 是基础权重（官方一手源 > 媒体 > 聚合），max 是单源抓取上限。
   filter 可选，titleOnly: true 表示只用标题命中关键词，避免摘要顺带词带偏主题。 */
const FEEDS = [
  { source: '量子位', url: 'https://www.qbitai.com/feed', max: 8, lang: 'zh', weight: 10 },
  { source: '36氪', url: 'https://www.36kr.com/feed', max: 8, lang: 'zh', weight: 7, filter: AI_FILTER, titleOnly: true },
  { source: 'InfoQ', url: 'https://www.infoq.cn/feed', max: 6, lang: 'zh', weight: 6, filter: AI_FILTER, titleOnly: true },
  { source: 'OpenAI News', url: 'https://openai.com/news/rss.xml', max: 6, lang: 'en', weight: 12 },
  { source: 'Google AI Blog', url: 'https://blog.google/technology/ai/rss/', max: 5, lang: 'en', weight: 10 },
  { source: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', max: 6, lang: 'en', weight: 8 },
  { source: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', max: 6, lang: 'en', weight: 8 },
  { source: 'MIT Tech Review', url: 'https://www.technologyreview.com/topic/artificial-intelligence/feed', max: 5, lang: 'en', weight: 8, filter: TECH_FILTER, titleOnly: true },
  { source: 'Ars Technica AI', url: 'https://arstechnica.com/ai/feed/', max: 6, lang: 'en', weight: 7, filter: TECH_FILTER, titleOnly: true },
  { source: 'AWS ML Blog', url: 'https://aws.amazon.com/blogs/machine-learning/feed/', max: 4, lang: 'en', weight: 6, filter: TECH_FILTER, titleOnly: true }
];

/* ---------------- 评分信号（纯规则，不生成文案） ---------------- */
const PROMO_RE = /培训|年会|专场|分享精华|听企业说|报名|招聘|课程|限时|优惠|促销|直播预告|嘉宾|峰会|大会|某互联网企业|某跨境|点击领取|白皮书下载/i;
const OFFICIAL_RE = /发布|推出|上线|开源|官宣|launch(?:es|ed|ing)?|introduc(?:e|es|ing)|announc(?:e|es|ed|ing)|release(?:s|d)?|unveil(?:s|ed)?|now available|out now/i;
const SUBSTANCE_RE = /模型|大模型|算力|芯片|智能体|agent|benchmark|weights|open[\s-]?source|gpt|claude|gemini|qwen|deepseek|llama|kimi|api|论文|research|framework|inference|训练/i;
const GUIDE_RE = /教程|指南|入门|实践|how to|guide|tutorial|prompt|tips|recipe/i;
const SENSATION_RE = /被问到|大睡理论|炸了|刷屏|震惊|热议|吐槽/i;
const OFF_TOPIC_RE = /border deaths|trade war|immigration|election|congress|关税|边境|选举/i;
const LOW_VALUE_RE = /^(quoting|weekly roundup|digest|链接|周报|书单)/i;
const DIGEST_RE = /8点1氪|早报|晚报|快讯|简讯|每日一览|新闻汇总|全天|美股全线|降薪|月工资|影游旗舰/i;

const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ldquo: '“', rdquo: '”',
  lsquo: '‘', rsquo: '’', mdash: '—', ndash: '–', hellip: '…', middot: '·', copy: '©', reg: '®', trade: '™'
};

function decodeEntities(input) {
  return String(input)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => (NAMED[n.toLowerCase()] !== undefined ? NAMED[n.toLowerCase()] : m));
}

function clean(raw, deep) {
  if (!raw) return '';
  let s = String(raw).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  s = s.replace(/<[^>]+>/g, ' ');
  s = decodeEntities(s);
  /* 部分 RSS 把正文 HTML 转义后再放进 description，解码后会重新出现标签，需要再清一次；
     标题不做二次清理，避免把 <datasette-lite> 这类标题文本误删。 */
  if (deep) {
    s = s.replace(/<[^>]+>/g, ' ');
    s = decodeEntities(s);
  }
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function truncate(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastStop = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'), cut.lastIndexOf('？'), cut.lastIndexOf('. '), cut.lastIndexOf('；'));
  const base = lastStop > max * 0.6 ? cut.slice(0, lastStop + 1) : cut;
  return base.replace(/[\s,，、；;:：.]+$/, '') + '…';
}

function tagOf(title, summary) {
  const rules = [
    [/教程|指南|tips|guide|prompt|how to|tutorial|入门/i, '教程'],
    [/开源|open[\s-]?source|权重|weights|\bllama\b|\bqwen\b|hugging\s?face/i, '开源'],
    [/安全|security|漏洞|cyber|越狱|jailbreak|攻击|guardrail|监管|法规|政策|隐私|法院|停售|regulation|privacy|lawsuit/i, '安全'],
    [/agent|智能体|workflow|自动化/i, 'Agent'],
    [/算力|芯片|gpu|nvidia|硬件|数据中心|基础设施|infrastructure/i, '算力'],
    [/模型|model|gpt|claude|gemini|qwen|deepseek|kimi|glm|可灵|即梦|豆包|文心|智谱|minimax|midjourney|sora|runway|voyager|发布|推出|上线|release|launch|introduc/i, '模型'],
    [/论文|研究|research|benchmark|scientific|science/i, '研究'],
    [/融资|营收|收入|定价|价格|business|revenue|funding|pricing|ipo|收购|acquisition|收费|商业/i, '产业']
  ];
  /* 先只看标题，避免摘要里的顺带词把主题带偏 */
  for (const [re, tag] of rules) if (re.test(title)) return tag;
  for (const [re, tag] of rules) if (re.test(summary)) return tag;
  return '动态';
}

function stripTags(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1] : '';
}

function parseFeed(xml) {
  const isAtom = /<entry[\s>]/i.test(xml) && !/<item[\s>]/i.test(xml);
  const blocks = isAtom
    ? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || []
    : xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];

  return blocks.map((b) => {
    let link = '';
    if (isAtom) {
      const links = b.match(/<link\b[^>]*>/gi) || [];
      const alternate = links.find((l) => /rel=["']alternate["']/i.test(l)) || links[0] || '';
      const href = alternate.match(/href=["']([^"']+)["']/i);
      link = href ? href[1] : '';
      if (!link) link = clean(stripTags(b, 'id'));
    } else {
      link = clean(stripTags(b, 'link'));
      if (!link) {
        const guid = b.match(/<guid[^>]*isPermaLink=["']true["'][^>]*>([\s\S]*?)<\/guid>/i);
        if (guid) link = clean(guid[1]);
      }
    }
    const title = clean(stripTags(b, 'title'));
    let summary = clean(stripTags(b, 'description') || stripTags(b, 'summary') || stripTags(b, 'dc:description'), true);
    if (/^点击查看原文/.test(summary)) summary = '';
    const rawDate = clean(stripTags(b, 'pubDate') || stripTags(b, 'published') || stripTags(b, 'updated') || stripTags(b, 'dc:date'));
    return { title, link, summary, rawDate };
  }).filter((it) => it.title && /^https?:\/\//i.test(it.link) && !Number.isNaN(new Date(it.rawDate).getTime()));
}

function hashId(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return 'n' + h.toString(36);
}

const beijingDate = (d) => new Date(new Date(d).getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);

async function fetchFeed(feed, attempt = 1) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(feed.url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*;q=0.8'
      }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const xml = await res.text();
    let items = parseFeed(xml);
    if (feed.filter) items = items.filter((it) => feed.titleOnly ? feed.filter.test(it.title) : feed.filter.test(it.title + ' ' + it.summary.slice(0, 240)));
    return items
      .sort((a, b) => new Date(b.rawDate) - new Date(a.rawDate))
      .slice(0, feed.max)
      .map((it) => ({
        id: hashId(it.link),
        date: beijingDate(it.rawDate),
        ts: new Date(it.rawDate).getTime(),
        tag: tagOf(it.title, truncate(it.summary, feed.lang === 'zh' ? 108 : 178)),
        title: truncate(it.title, 92),
        summary: truncate(it.summary, feed.lang === 'zh' ? 108 : 178),
        source: feed.source,
        url: it.link,
        lang: feed.lang
      }));
  } catch (err) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, attempt === 1 ? 800 : 1800));
      return fetchFeed(feed, attempt + 1);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------------- 编辑规则：评分 / 去重 / 配额 ---------------- */
function scoreOf(it, feed, now) {
  const ageH = (now - it.ts) / 3600000;
  if (ageH > MAX_AGE_DAYS * 24 || ageH < -12) return -Infinity; // 过期或异常未来时间直接排除
  let s = feed.weight || 6;
  if (ageH <= 12) s += 8;
  else if (ageH <= 24) s += 6;
  else if (ageH <= 48) s += 3;
  else if (ageH <= 96) s += 1;

  const t = it.title;
  if (OFFICIAL_RE.test(t)) s += 4;
  if (SUBSTANCE_RE.test(t)) s += 3;
  if (GUIDE_RE.test(t)) s += 2;
  if (it.summary.length >= 40) s += 2;
  if (it.lang === 'zh') s += 3; // 中文门户适度加权，再由配额平衡中英比例

  if (PROMO_RE.test(t)) s -= 12; // 培训/年会/课程/软文
  if (SENSATION_RE.test(t)) s -= 4;
  if (OFF_TOPIC_RE.test(t)) s -= 10;
  if (DIGEST_RE.test(t)) s -= 10; // 综合早报/泛财经/消费电子快讯
  if (LOW_VALUE_RE.test(t)) s -= 5;
  return s;
}

function normUrl(u) {
  try {
    const x = new URL(u);
    x.hash = '';
    for (const k of [...x.searchParams.keys()]) if (/^utm_|^ref$|^source$/i.test(k)) x.searchParams.delete(k);
    return x.toString().replace(/\/+$/, '').toLowerCase();
  } catch { return u.toLowerCase(); }
}

function normTitle(t) {
  return t.replace(/[\s\p{P}\p{S}]+/gu, '').toLowerCase();
}

const EN_STOP = new Set(['the', 'and', 'for', 'with', 'from', 'that', 'this', 'into', 'your', 'how', 'why', 'what', 'when', 'new', 'its', 'over', 'about', 'ai']);
const ZH_STOP = new Set(['的', '了', '在', '是', '和', '与', '为', '对', '中', '上', '下', '一', '个', '将', '把', '被']);

function tokensOf(title) {
  const s = title.toLowerCase();
  const en = (s.match(/[a-z][a-z0-9+.#-]{2,}/g) || []).filter((w) => !EN_STOP.has(w));
  const zh = s.replace(/[^\u4e00-\u9fff]+/g, ' ').trim();
  const bi = [];
  for (const seg of zh.split(/\s+/)) {
    for (let i = 0; i < seg.length - 1; i++) {
      const g = seg.slice(i, i + 2);
      if (!ZH_STOP.has(g)) bi.push(g);
    }
  }
  return new Set([...en, ...bi]);
}

/* 同系列栏目标题：如「AI人才培养实效，听企业说｜…」取竖线前的系列名 */
function seriesKey(title) {
  const m = title.split(/[｜|]/)[0].trim();
  return m.length >= 8 ? normTitle(m) : '';
}

function isNearDup(a, b) {
  if (Math.abs(a.ts - b.ts) > 3 * 86400000) return false;
  const sa = seriesKey(a.title);
  if (sa && a.source === b.source && sa === seriesKey(b.title)) return true;
  if (a.tokens.size < 4 || b.tokens.size < 4) return false;
  let inter = 0;
  for (const t of a.tokens) if (b.tokens.has(t)) inter++;
  return inter / Math.min(a.tokens.size, b.tokens.size) >= 0.72;
}

function selectBalanced(pool, now, minScore) {
  /* 第一轮：按分数降序做精确 + 近似 + 系列去重，并过滤低分 */
  const ranked = pool.slice().sort((a, b) => b.score - a.score || b.ts - a.ts);
  const kept = [];
  const seenUrl = new Set();
  const seenTitle = new Set();
  let lowScore = 0;
  let dupDropped = 0;

  for (const it of ranked) {
    if (it.score < minScore) { lowScore++; continue; }
    const nu = normUrl(it.url);
    const nt = normTitle(it.title);
    if (seenUrl.has(nu) || seenTitle.has(nt)) { dupDropped++; continue; }
    if (kept.some((k) => isNearDup(it, k))) { dupDropped++; continue; }
    seenUrl.add(nu);
    seenTitle.add(nt);
    kept.push(it);
  }

  /* 第二轮：配额平衡——单源上限、单标签上限、中文保底（中文门户） */
  const zhTarget = Math.min(Math.ceil(TOTAL_LIMIT * 0.55), 14);
  const sourceCount = new Map();
  const tagCount = new Map();
  const canTake = (it, relaxed) => {
    const sc = sourceCount.get(it.source) || 0;
    const tc = tagCount.get(it.tag) || 0;
    return sc < PER_SOURCE + (relaxed ? 2 : 0) && tc < PER_TAG + (relaxed ? 3 : 0);
  };
  const take = (it) => {
    sourceCount.set(it.source, (sourceCount.get(it.source) || 0) + 1);
    tagCount.set(it.tag, (tagCount.get(it.tag) || 0) + 1);
  };

  const chosen = [];
  const rest = [];
  let zhCount = 0;
  for (const it of kept) {
    if (it.lang === 'zh' && zhCount >= zhTarget) { rest.push(it); continue; }
    if (!canTake(it, false)) { rest.push(it); continue; }
    take(it);
    chosen.push(it);
    if (it.lang === 'zh') zhCount++;
  }
  for (const it of rest) {
    if (chosen.length >= TOTAL_LIMIT) break;
    if (!canTake(it, true)) continue;
    take(it);
    chosen.push(it);
  }
  /* 极端情况兜底：可用条目不足时不硬凑空位，按分数补齐即可 */
  if (chosen.length < TOTAL_LIMIT) {
    const picked = new Set(chosen.map((x) => x.url));
    for (const it of kept) {
      if (chosen.length >= TOTAL_LIMIT) break;
      if (!picked.has(it.url)) chosen.push(it);
    }
  }
  return { list: chosen.slice(0, TOTAL_LIMIT).sort((a, b) => b.ts - a.ts), kept, lowScore, dupDropped };
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const i = cursor++;
      try { out[i] = await fn(items[i]); }
      catch (err) { out[i] = { source: items[i].source, error: err }; }
    }
  }));
  return out;
}

/* ---------------- 主流程 ---------------- */
const now = Date.now();
const feedMap = new Map(FEEDS.map((f) => [f.source, f]));
const results = await mapLimit(FEEDS, CONCURRENCY, async (feed) => ({
  source: feed.source,
  items: await fetchFeed(feed)
}));

const pool = [];
let failed = 0;
for (const r of results) {
  if (r.error || !r.items) {
    failed++;
    const err = r.error;
    console.warn(`✗ ${String(r.source).padEnd(18)} 失败：${err?.name === 'AbortError' ? '请求超时' : err?.message || '未知错误'}`);
    continue;
  }
  const feed = feedMap.get(r.source);
  let added = 0;
  for (const it of r.items) {
    const score = scoreOf(it, feed, now);
    if (score === -Infinity) continue;
    pool.push({ ...it, score, tokens: tokensOf(it.title) });
    added++;
  }
  console.log(`✓ ${r.source.padEnd(18)} 候选 ${String(r.items.length).padStart(2)} 条，入池 ${String(added).padStart(2)} 条`);
}

if (!pool.length) {
  console.error('\n所有来源均无可用条目，已保留原 js/news.js。请检查网络后重试。');
  process.exit(1);
}

/* 新闻淡季逐级放宽分数门槛，保证条目数尽量稳定；仍不输出任何主观文案 */
let selected = null;
let usedFloor = MIN_SCORE;
for (const floor of [MIN_SCORE, Math.max(10, MIN_SCORE - 3), Math.max(6, MIN_SCORE - 6), 0]) {
  selected = selectBalanced(pool, now, floor);
  usedFloor = floor;
  if (selected.list.length >= TOTAL_LIMIT) break;
}
if (!selected.list.length) {
  console.error('\n评分与去重后无可用条目，已保留原 js/news.js。可尝试降低 --min-score。');
  process.exit(1);
}
const { list, kept, lowScore, dupDropped } = selected;
const relaxedNote = usedFloor < MIN_SCORE ? `（淡季放宽门槛至 ${usedFloor} 分）` : '';

const today = beijingDate(now);
const stamp = new Date(now + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16);
const countBy = (key) => list.reduce((m, x) => (m[x[key]] = (m[x[key]] || 0) + 1, m), {});
const srcDist = countBy('source');
const tagDist = countBy('tag');
const zhCount = list.filter((x) => x.lang === 'zh').length;

console.log(`\n编辑规则：入池 ${pool.length} → 低分剔除 ${lowScore} → 近似/系列去重 ${dupDropped} → 配额后 ${kept.length} → 最终 ${list.length} ${relaxedNote}`);
console.log(`来源分布：${Object.entries(srcDist).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
console.log(`标签分布：${Object.entries(tagDist).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
console.log(`语言配比：中文 ${zhCount} / 英文 ${list.length - zhCount}`);
console.log('评分前 5：');
for (const it of kept.slice(0, 5)) console.log(`  ${String(it.score).padStart(2)} 分  [${it.source}] ${it.title.slice(0, 72)}`);

if (DRY_RUN) {
  console.log(`\n入选 ${list.length} 条（按时间倒序）：`);
  for (const it of list) console.log(`  ${it.date}  ${String(it.score).padStart(2)}分  ${it.tag.padEnd(4)}  [${it.source.padEnd(16)}] ${it.title.slice(0, 76)}`);
  console.log('\n--dry-run：未写入 js/news.js。');
  process.exit(0);
}

const lines = list.map((it) =>
  '  ' + JSON.stringify({
    id: it.id, date: it.date, tag: it.tag, title: it.title, summary: it.summary, source: it.source, url: it.url
  })
);
const body = `/* ==========================================================================
   AI 探索站 · 资讯数据（自动生成，请勿手动编辑）
   --------------------------------------------------------------------------
   由 scripts/update-news.mjs 抓取公开 RSS / Atom 源生成。
   最近更新：${stamp}（北京时间）  条目数：${list.length}
   编辑规则：多源加权 + 时效/内容评分 + 近似去重 + 来源/标签/中英配额（纯规则，无 AI 文案）
   标题、摘要与链接来自各来源媒体，版权归原作者所有；本站仅作索引与跳转。
   ========================================================================== */
const NEWS = [
${lines.join(',\n')}
];
const NEWS_UPDATED = '${today}';
if (typeof module !== 'undefined') module.exports = { NEWS, NEWS_UPDATED };
`;

writeFileSync(OUT, body, 'utf8');
console.log(`\n已写入 js/news.js：${list.length} 条资讯（${failed ? failed + ' 个来源失败' : '全部来源正常'}），最近更新 ${today}`);
