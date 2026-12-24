#!/usr/bin/env node
/* ==========================================================================
   AI 探索站 · 触发 GitHub Actions 资讯更新
   --------------------------------------------------------------------------
   用途：GitHub Actions 的 schedule 是 "best effort"，可能延迟数小时或整天漏跑。
   本机计划任务 / 任意外部定时器调用本脚本，即可主动触发一次更新工作流。
   工作流内已有「今日已更新则跳过」守卫，重复触发不会产生重复提交。

   用法：
     node scripts/trigger-news.mjs              触发一次（当天已更新会被守卫跳过）
     node scripts/trigger-news.mjs --force      忽略当日守卫，强制重新抓取
     GITHUB_TOKEN=xxx node scripts/trigger-news.mjs   显式指定 token

   Token 未设置时，从本机 Git 凭据管理器读取（git credential fill），不需要明文保存。
   需要的最小权限：对该仓库的 Actions 有写入权限（触发 workflow_dispatch）。
   ========================================================================== */
import { spawnSync } from 'node:child_process';

const REPO = 'forlinux-xlq/AITlase';
const WORKFLOW = 'news.yml';
const force = process.argv.includes('--force');

function tokenFromGit() {
  const r = spawnSync('git', ['credential', 'fill'], {
    input: 'protocol=https\nhost=github.com\n\n',
    encoding: 'utf8',
    windowsHide: true
  });
  if (r.status !== 0) return '';
  const m = /^password=(.+)$/m.exec(r.stdout || '');
  return m ? m[1].trim() : '';
}

const token = process.env.GITHUB_TOKEN || tokenFromGit();
if (!token) {
  console.error('未找到 GitHub 凭据。请设置 GITHUB_TOKEN 环境变量，或先配置 Git 凭据管理器。');
  process.exit(1);
}

const api = `https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`;
let res;
try {
  res = await fetch(api, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ ref: 'main', inputs: { force } })
  });
} catch (err) {
  console.error('请求 GitHub API 失败：' + (err && err.message ? err.message : err));
  process.exit(1);
}

if (res.status === 204) {
  console.log(`已触发「每日更新 AI 资讯」工作流${force ? '（force=true，忽略当日守卫）' : ''}。`);
  console.log(`查看进度：https://github.com/${REPO}/actions/workflows/${WORKFLOW}`);
} else {
  const body = await res.text().catch(() => '');
  console.error(`触发失败：HTTP ${res.status} ${body.slice(0, 400)}`);
  process.exit(1);
}
