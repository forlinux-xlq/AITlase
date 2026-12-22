#!/usr/bin/env node
/* ==========================================================================
   AI 探索站 · 资讯自动更新脚本
   --------------------------------------------------------------------------
   零依赖（Node 18+ 自带 fetch）。抓取公开 RSS / Atom 源，生成 js/news.js。
   用法：
     node scripts/update-news.mjs
     node scripts/update-news.mjs --limit 20 --timeout 20000
   说明：
     - 只保存标题、简短摘要、来源、发布日期与原文链接，版权归原作者所有。
     - 任一来源抓取失败不会中断整体更新；若全部失败则保留原文件并返回非零退出码。
     - 上线后想保持资讯新鲜，可每周手动运行一次，或交给 CI 定时任务（见 README）。
   ========================================================================== */

import { writeFileSync, readFileSync } from 'node:fs';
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

/* 想增删来源，改这里即可。filter 可选，用于只保留命中关键词的条目。 */
const AI_FILTER = /AI|人工智能|大模型|智能体|Agent|算力|芯片|模型|机器人|自动驾驶/i;
const FEEDS = [
  { source: '量子位', url: 'https://www.qbitai.com/feed', max: 5, lang: 'zh' },
  { source: '36氪', url: 'https://www.36kr.com/feed', max: 3, lang: 'zh', filter: AI_FILTER, titleOnly: true },
  { source: 'InfoQ', url: 'https://www.infoq.cn/feed', max: 3, lang: 'zh', filter: AI_FILTER, titleOnly: true },
  { source: 'OpenAI News', url: 'https://openai.com/news/rss.xml', max: 4, lang: 'en' },
  { source: 'Google AI Blog', url: 'https://blog.google/technology/ai/rss/', max: 3, lang: 'en' },
  { source: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', max: 4, lang: 'en' },
  { source: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', max: 3, lang: 'en' }
];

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
    [/模型|model|gpt|claude|gemini|qwen|deepseek|kimi|glm|发布|推出|上线|release|launch|introduc/i, '模型'],
    [/agent|智能体|workflow|自动化/i, 'Agent'],
    [/安全|security|漏洞|cyber|越狱|jailbreak|攻击/i, '安全'],
    [/融资|营收|收入|定价|价格|business|revenue|funding|pricing|ipo|收购|acquisition|收费/i, '产业']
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

const beijingDate = (d) => {
  const t = new Date(d);
  return new Date(t.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
};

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
      .map((it) => {
        const summary = truncate(it.summary, feed.lang === 'zh' ? 108 : 178);
        return {
          id: hashId(it.link),
          date: beijingDate(it.rawDate),
          ts: new Date(it.rawDate).getTime(),
          tag: tagOf(it.title, summary),
          title: truncate(it.title, 92),
          summary,
          source: feed.source,
          url: it.link
        };
      });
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

const collected = [];
const seenUrl = new Set();
const seenTitle = new Set();
let failed = 0;

for (const feed of FEEDS) {
  try {
    const items = await fetchFeed(feed);
    let kept = 0;
    for (const it of items) {
      const norm = it.title.replace(/\s+/g, '').toLowerCase();
      if (seenUrl.has(it.url) || seenTitle.has(norm)) continue;
      seenUrl.add(it.url);
      seenTitle.add(norm);
      collected.push(it);
      kept++;
    }
    console.log(`✓ ${feed.source.padEnd(16)} 抓取 ${items.length} 条，新增 ${kept} 条`);
  } catch (err) {
    failed++;
    console.warn(`✗ ${feed.source.padEnd(16)} 失败：${err.name === 'AbortError' ? '请求超时' : err.message}`);
  }
}

if (!collected.length) {
  console.error('\n所有来源均未返回可用条目，已保留原 js/news.js。请检查网络后重试。');
  process.exit(1);
}

collected.sort((a, b) => b.ts - a.ts);
const list = collected.slice(0, TOTAL_LIMIT);
const today = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
const stamp = new Date(Date.now() + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16);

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
