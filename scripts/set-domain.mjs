#!/usr/bin/env node
/* ==========================================================================
   AI 探索站 · 上线前配置脚本
   --------------------------------------------------------------------------
   一次写入站点域名、反馈邮箱、备案号，并同步 index.html / 404 元信息 /
   robots.txt / sitemap.xml 里的站点地址。
   用法：
     node scripts/set-domain.mjs https://ai.example.com \
       --email hello@example.com --icp "京ICP备12345678号-1" --police "京公网安备 11010102000001号"
   可选项：--analytics "百度统计id"  --repo "https://github.com/用户/仓库"
   ========================================================================== */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const positional = args.filter((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));

function flag(name) {
  const i = args.indexOf('--' + name);
  return i > -1 && args[i + 1] !== undefined ? args[i + 1] : null;
}

const rawUrl = positional[0] || flag('url');
if (!rawUrl) {
  console.error('用法：node scripts/set-domain.mjs https://你的域名 [--email 邮箱] [--icp 备案号] [--police 公安备案号] [--analytics 统计id]');
  process.exit(1);
}
let siteUrl;
try {
  const u = new URL(rawUrl);
  if (!/^https?:$/.test(u.protocol)) throw new Error('只支持 http/https');
  siteUrl = u.origin + u.pathname.replace(/\/+$/, '');
} catch (err) {
  console.error('域名格式不正确：' + rawUrl + '（示例：https://ai.example.com）');
  process.exit(1);
}

const fields = {
  url: siteUrl,
  email: flag('email'),
  icp: flag('icp'),
  police: flag('police'),
  analytics: flag('analytics'),
  repo: flag('repo')
};

const q = (v) => "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

/* 1. js/site.js */
const sitePath = path.join(ROOT, 'js', 'site.js');
let siteSrc = readFileSync(sitePath, 'utf8');
let changed = 0;
for (const [key, val] of Object.entries(fields)) {
  if (val === null || val === undefined) continue;
  const re = new RegExp('(\\b' + key + ":\\s*)'(?:[^'\\\\]|\\\\.)*'");
  if (!re.test(siteSrc)) { console.warn('跳过：js/site.js 中找不到字段 ' + key); continue; }
  siteSrc = siteSrc.replace(re, (_m, pre) => pre + q(val));
  changed++;
}
writeFileSync(sitePath, siteSrc, 'utf8');

/* 2. 替换静态文件中的站点地址：优先 __SITE_URL__ 占位符，其次替换旧的 canonical 地址（含子路径） */
const htmlPath = path.join(ROOT, 'index.html');
let html = readFileSync(htmlPath, 'utf8');
let oldBase = null;
if (!html.includes('__SITE_URL__')) {
  const m = html.match(/<link rel="canonical" href="(https?:\/\/[^"]+?)"/);
  if (m) oldBase = m[1].replace(/\/+$/, '');
}
const swap = (text) => {
  let out = text.split('__SITE_URL__').join(siteUrl);
  if (oldBase && oldBase !== siteUrl) out = out.split(oldBase).join(siteUrl);
  return out;
};
html = swap(html);
writeFileSync(htmlPath, html, 'utf8');

for (const rel of ['robots.txt', 'sitemap.xml', '404.html']) {
  const p = path.join(ROOT, rel);
  if (!existsSync(p)) continue;
  writeFileSync(p, swap(readFileSync(p, 'utf8')), 'utf8');
}

console.log('已写入站点地址：' + siteUrl);
console.log('已更新字段：' + changed + ' 个（js/site.js）');
console.log('已同步：index.html' + (existsSync(path.join(ROOT, 'robots.txt')) ? '、robots.txt、sitemap.xml、404.html' : ''));
const hasRepo = /repo:\s*'[^']+'/.test(readFileSync(sitePath, 'utf8'));
if (fields.email === null) console.log(hasRepo ? '提示：还没填 --email，反馈渠道将回退到 SITE.repo 的 Issues 页面。' : '提示：还没填 --email，页脚与反馈页会显示“尚未配置”。');
if (fields.icp === null) console.log('提示：还没填 --icp；如果服务器在中国大陆，上线前需要完成 ICP 备案并在页脚展示备案号。');
console.log('\n下一步：node scripts/update-news.mjs && node scripts/check-links.mjs');
