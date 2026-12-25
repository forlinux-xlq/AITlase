#!/usr/bin/env node
/* ==========================================================================
   AI 探索站 · 外链可用性巡检
   --------------------------------------------------------------------------
   读取 js/data.js 中的全部资源 URL 与行业观察 sources[].url，并发请求并输出三类结果：
     OK          2xx / 3xx（跟随跳转后）
     BLOCKED     403 / 405 / 429 等反爬或需人工验证（不一定是坏链，建议人工打开一次）
     BROKEN      404 / 410 / 5xx / 超时 / DNS 或 TLS 失败
   用法：
     node scripts/check-links.mjs            # 全量巡检
     node scripts/check-links.mjs --json out.json
   建议每季度跑一次，把 BROKEN 的资源从 js/data.js 里更新或删除。
   ========================================================================== */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const jsonIdx = args.indexOf('--json');
const CONCURRENCY = 10;
const TIMEOUT = 15000;

const ctx = { module: { exports: {} } };
vm.createContext(ctx);
vm.runInContext(readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8'), ctx, { filename: 'js/data.js' });
const { RESOURCES, INSIGHTS } = ctx.module.exports;

const targets = [];
const seen = new Set();
for (const r of RESOURCES) {
  if (!r.url || seen.has(r.url)) continue;
  seen.add(r.url);
  targets.push({ id: r.id, name: r.name, url: r.url, kind: '资源' });
}
for (const x of INSIGHTS || []) {
  for (const s of x.sources || []) {
    if (!s.url || seen.has(s.url)) continue;
    seen.add(s.url);
    targets.push({ id: x.id, name: s.label, url: s.url, kind: '观察参考' });
  }
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

async function checkOne(url, attempt = 1) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' }
    });
    try { if (res.body && res.body.cancel) await res.body.cancel(); } catch (e) { /* ignore */ }
    const s = res.status;
    if (s < 400) return { status: 'OK', code: s };
    if ([403, 405, 406, 429, 451].includes(s)) return { status: 'BLOCKED', code: s };
    if (attempt < 2) return checkOne(url, attempt + 1);
    return { status: 'BROKEN', code: s };
  } catch (err) {
    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 600));
      return checkOne(url, attempt + 1);
    }
    return { status: 'BROKEN', code: err.name === 'AbortError' ? 'TIMEOUT' : (err.cause && err.cause.code ? err.cause.code : 'NETERR') };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
let cursor = 0;
async function worker() {
  while (cursor < targets.length) {
    const t = targets[cursor++];
    const r = await checkOne(t.url);
    results.push({ ...t, ...r });
    process.stdout.write(r.status === 'OK' ? '.' : (r.status === 'BLOCKED' ? '?' : 'X'));
  }
}

console.log(`开始巡检 ${targets.length} 个外链（并发 ${CONCURRENCY}，超时 ${TIMEOUT / 1000}s）…\n`);
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log('\n');

const ok = results.filter((r) => r.status === 'OK');
const blocked = results.filter((r) => r.status === 'BLOCKED');
const broken = results.filter((r) => r.status === 'BROKEN');

for (const group of [['BROKEN', broken], ['BLOCKED（反爬，建议人工确认）', blocked]]) {
  if (!group[1].length) continue;
  console.log(`\n【${group[0]}】${group[1].length} 个：`);
  group[1].sort((a, b) => a.id.localeCompare(b.id)).forEach((r) => {
    console.log(`  ${String(r.code).padEnd(8)} ${r.id.padEnd(18)} ${r.name}  ${r.url}`);
  });
}
const byKind = (kind) => {
  const g = results.filter((r) => r.kind === kind);
  return `${kind} ${g.length}（正常 ${g.filter((r) => r.status === 'OK').length} / 异常 ${g.filter((r) => r.status === 'BROKEN').length}）`;
};
console.log(`\n分类：${byKind('资源')} · ${byKind('观察参考')}`);
console.log(`汇总：正常 ${ok.length} / 反爬待确认 ${blocked.length} / 异常 ${broken.length}（共 ${results.length}）`);
if (jsonIdx > -1 && args[jsonIdx + 1]) {
  writeFileSync(args[jsonIdx + 1], JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2));
  console.log('明细已写入 ' + args[jsonIdx + 1]);
}
process.exit(broken.length ? 1 : 0);
