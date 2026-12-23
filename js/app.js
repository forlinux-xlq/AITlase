/* ==========================================================================
   AI 探索站 · 交互与渲染
   --------------------------------------------------------------------------
   无依赖。内容来自 js/data.js（资源/教程/观察）、js/news.js（资讯）、
   js/pages.js（说明页），站点配置在 js/site.js。本文件只负责视图、路由、
   搜索与主题。所有长内容均为整页路由，不再使用详情抽屉。
   路由：#/ 首页，#/s/<栏目 id> 栏目页，#/p/<页面 id> 说明页，#/t/<教程 id> 教程手册，#/i/<观察 id> 观察文章，#/r/<资源 id> 资源详情，#/n/<资讯 id> 资讯详情。
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- 小工具 ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const pad = (n) => String(n).padStart(2, '0');
  const fmtDate = (d) => String(d).replace(/-/g, '.');
  const fmtMonth = (ym) => { const p = String(ym).split('-'); return p.length === 2 ? `${p[0]} 年 ${Number(p[1])} 月` : String(ym); };
  const WINDOW_HINT = '<span class="sr-only">（在新窗口打开）</span>';

  const SITE_CFG = (typeof SITE !== 'undefined' && SITE) ? SITE : {};
  const NEWS_LIST = (typeof NEWS !== 'undefined' && Array.isArray(NEWS)) ? NEWS : [];
  const NEWS_UPDATED_AT = (typeof NEWS_UPDATED !== 'undefined') ? NEWS_UPDATED : '';
  const PAGES_LIST = (typeof PAGES !== 'undefined' && Array.isArray(PAGES)) ? PAGES : [];

  const byId = {};
  RESOURCES.forEach((r) => { byId[r.id] = r; });
  const secById = {};
  const secByType = {};
  SECTIONS.forEach((s) => {
    secById[s.id] = s;
    if (s.type) secByType[s.type] = s;
  });
  const pageById = {};
  PAGES_LIST.forEach((p) => { pageById[p.id] = p; });

  const FEE_CLASS = { '免费': 'free', '免费+付费': 'freemium', '按量付费': 'metered', '付费': 'paid' };
  const feeClass = (fee) => FEE_CLASS[fee] || 'freemium';

  const view = $('#view');
  const DEFAULT_TITLE = document.title;
  const descMeta = $('meta[name="description"]');
  const DEFAULT_DESC = descMeta ? descMeta.getAttribute('content') : '';

  function setMeta(title, desc) {
    document.title = title || DEFAULT_TITLE;
    const d = desc || DEFAULT_DESC;
    if (descMeta) descMeta.setAttribute('content', d);
    const ogT = $('meta[property="og:title"]');
    const ogD = $('meta[property="og:description"]');
    if (ogT) ogT.setAttribute('content', title || DEFAULT_TITLE);
    if (ogD) ogD.setAttribute('content', d);
  }

  /* ---------------- 内联 SVG 图标 ---------------- */
  const ICON_PATHS = {
    home: '<path d="M4 10.6 12 4l8 6.6V20h-5.4v-5h-5.2v5H4z"/>',
    news: '<rect x="4" y="5" width="16" height="15" rx="2.2"/><path d="M8 9.5h8M8 13h8M8 16.5h5"/>',
    tools: '<rect x="4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.6"/><path d="M16.7 13.6v6M13.7 16.6h6"/>',
    models: '<path d="M12 3.2 20 7.6v8.8L12 20.8 4 16.4V7.6z"/><path d="M4 7.6l8 4.4 8-4.4M12 12v8.8"/>',
    agents: '<path d="M12 8V4.6"/><circle cx="12" cy="3.2" r="1.1"/><rect x="4.6" y="8" width="14.8" height="11" rx="3"/><circle cx="9.4" cy="13.2" r="1"/><circle cx="14.6" cy="13.2" r="1"/><path d="M9.8 16.4h4.4"/>',
    local: '<rect x="3" y="4" width="18" height="12.6" rx="2"/><path d="M8 20h8M12 16.6V20"/>',
    tutorials: '<path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H20v15.6H6.6A2.6 2.6 0 0 0 4 21V5.6z"/><path d="M4 18.6A2.6 2.6 0 0 1 6.6 16H20"/><path d="M9 7.6h6"/>',
    insights: '<path d="M4 19.2V4.8M4 19.2h16"/><path d="M7.6 15.4l3.4-4 3 2.4 4.6-5.4"/>'
  };
  const icon = (name, size) =>
    `<svg width="${size || 16}" height="${size || 16}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;

  /* ---------------- 顶栏 / 侧栏 / 页脚 ---------------- */
  const TOP_NAV = ['home', 'news', 'models', 'tools', 'tutorials'];
  const NAV_LABEL = { home: '首页', news: '资讯', models: '资源', tools: '工具', tutorials: '教程' };
  const POPULAR_GLYPH = { deepseek: '✦', chatgpt: '◉', claude: '✳', doubao: '✿', tongyi: '✣' };

  function renderNav() {
    $('#sideNav').innerHTML =
      `<a class="nav-link" href="#/" data-nav="home"><span class="nav-icon" aria-hidden="true">${icon('home', 17)}</span><span>首页</span></a>` +
      SECTIONS.map((s) => `
        <a class="nav-link" href="#/s/${s.id}" data-nav="${s.id}">
          <span class="nav-icon" aria-hidden="true">${icon(s.id, 17)}</span><span>${esc(s.title)}</span>
        </a>`).join('');

    $('#topNav').innerHTML = TOP_NAV.map((id) => {
      const href = id === 'home' ? '#/' : '#/s/' + id;
      return `<a class="top-link" href="${href}" data-top="${id}">${icon(id, 13)}<span>${NAV_LABEL[id]}</span></a>`;
    }).join('');

    $('#sideHot').innerHTML = HOT.map((id) => {
      const r = byId[id];
      if (!r) return '';
      return `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><span class="popular-dot ${esc(id)}" aria-hidden="true">${POPULAR_GLYPH[id] || '•'}</span>${esc(r.name)}${WINDOW_HINT}</a>`;
    }).join('');
  }

  function markNav(id) {
    $$('#sideNav .nav-link').forEach((a) => {
      const on = a.dataset.nav === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('#topNav .top-link').forEach((a) => {
      const on = a.dataset.top === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function renderFooter() {
    const year = $('#footYear');
    if (year) year.textContent = String(new Date().getFullYear());

    const meta = $('#footMeta');
    if (meta) meta.textContent = `${META.version} · 更新于 ${fmtDate(META.updated)}`;

    const news = $('#footNews');
    if (news) news.textContent = NEWS_UPDATED_AT ? fmtDate(NEWS_UPDATED_AT) : '—';

    const verify = $('#footVerify');
    if (verify) {
      const latest = RESOURCES.reduce((acc, r) => (r.verified && r.verified > acc ? r.verified : acc), '');
      verify.textContent = latest ? fmtDate(latest) : '—';
    }

    const emailLine = $('#footEmailLine');
    const emailLink = $('#footEmail');
    if (SITE_CFG.email && emailLine && emailLink) {
      emailLink.textContent = SITE_CFG.email;
      emailLink.href = 'mailto:' + SITE_CFG.email;
      emailLine.hidden = false;
    }

    const legal = $('#footLegal');
    if (legal) {
      const bits = [];
      if (SITE_CFG.icp) bits.push(`<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">${esc(SITE_CFG.icp)}</a>`);
      if (SITE_CFG.police) bits.push(`<span>${esc(SITE_CFG.police)}</span>`);
      legal.innerHTML = bits.join('<span aria-hidden="true">·</span>');
      legal.hidden = bits.length === 0;
    }
  }

  /* 可选统计：只在 js/site.js 配置了 analytics 时加载 */
  function loadAnalytics() {
    if (!SITE_CFG.analytics) return;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://hm.baidu.com/hm.js?' + encodeURIComponent(SITE_CFG.analytics);
    document.head.appendChild(s);
  }

  /* ---------------- Hero 轮播 ---------------- */
  const HERO_SLIDES = [
    {
      eyebrow: 'A GATEWAY TO THE AI WORLD', title: 'AI 探索站',
      lead: '发现 AI 世界，找到好工具，跟上 AI 发展',
      sub: '汇聚全球优质 AI 资源 · 提供专业的行业洞察 · 帮助每个人轻松拥抱 AI',
      cta: '开始探索', href: '#/s/tools'
    },
    {
      eyebrow: 'MODELS & API PLATFORMS', title: '一个 Key，连接大模型',
      lead: '把模型接进你的工作与程序',
      sub: '硅基流动、阿里云百炼、火山方舟、DeepSeek 开放平台…国内可直连的模型服务一次看全',
      cta: '看模型资源', href: '#/s/models'
    },
    {
      eyebrow: 'RUN AI LOCALLY', title: '把 AI 装进自己的电脑',
      lead: '断网也能用，数据不出门',
      sub: '从 Ollama、LM Studio 到 Open WebUI，按你的动手程度挑一个起点',
      cta: '看本地部署', href: '#/s/local'
    },
    {
      eyebrow: 'LEARN & BUILD', title: '从看懂，到搭出第一个 Agent',
      lead: '一条给普通人的 AI 成长路线',
      sub: `${TUTORIALS.length} 份操作手册 · 分步说明、可复制指令、文档与视频`,
      cta: '看学习教程', href: '#/s/tutorials'
    }
  ];

  const heroInner = (s) => `
    <div class="hero-eyebrow">${esc(s.eyebrow)}</div>
    <h1 id="hero-title">${esc(s.title)}</h1>
    <p class="hero-lead">${esc(s.lead)}</p>
    <p class="hero-subtitle">${esc(s.sub)}</p>
    <a class="primary-button" href="${s.href}">${esc(s.cta)} <span aria-hidden="true">→</span></a>`;

  const HERO_INTERVAL = 7000;
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let heroIdx = 0;
  let heroTimer = null;
  let heroBusy = false;

  function stopHero() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  }
  function startHero() {
    stopHero();
    if (reduceMotion) return;
    if (state.section !== null || !$('#heroCopy')) return;
    if (document.hidden) return;
    heroTimer = setInterval(() => goHero((heroIdx + 1) % HERO_SLIDES.length, false), HERO_INTERVAL);
  }
  function restartHero() { if (!reduceMotion) startHero(); }

  function goHero(next, fromUser) {
    if (heroBusy || next === heroIdx) return;
    const copy = $('#heroCopy');
    if (!copy) return;
    heroBusy = true;
    heroIdx = next;
    copy.classList.add('is-out');
    setTimeout(() => {
      const liveCopy = $('#heroCopy');
      if (liveCopy) {
        liveCopy.innerHTML = heroInner(HERO_SLIDES[heroIdx]);
        liveCopy.classList.remove('is-out');
      }
      $$('.hero-dot').forEach((d, i) => {
        const on = i === heroIdx;
        d.classList.toggle('selected', on);
        if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
      const idx = $('#heroIndex');
      if (idx) idx.textContent = pad(heroIdx + 1) + ' / ' + pad(HERO_SLIDES.length);
      heroBusy = false;
    }, reduceMotion ? 0 : 220);
    if (fromUser) restartHero();
  }

  /* ---------------- 首页 ---------------- */
  const QUICK_META = {
    siliconflow: { cls: 'logo-silicon', glyph: 'S', label: '大模型服务' },
    huggingface: { cls: 'logo-hf', glyph: '🤗', label: '开源模型社区' },
    modelscope: { cls: 'logo-ms', glyph: 'M', label: '魔搭社区', name: 'ModelScope' },
    ollama: { cls: 'logo-ollama', glyph: '♧', label: '本地大模型' },
    lmstudio: { cls: 'logo-lm', glyph: '▤', label: '本地运行工具' },
    chatgpt: { cls: 'logo-chatgpt', glyph: '◎', label: '智能助手' },
    claude: { cls: 'logo-claude', glyph: '✳', label: '智能助手' },
    deepseek: { cls: 'logo-deepseek', glyph: '✥', label: '国产大模型' }
  };

  const HOME_TOOLS = [
    { id: 'deepseek', icon: 'chat', glyph: '▰', sub: 'AI 对话助手 · 免费' },
    { id: 'jimeng', icon: 'draw', glyph: '✿', sub: 'AI 绘图 · 文生图' },
    { id: 'kling', icon: 'video', glyph: '▶', sub: '视频生成 · 图生视频' },
    { id: 'xunfei', icon: 'voice', glyph: '▥', sub: '语音转写 · 会议纪要' }
  ];

  const HOME_AGENTS = [
    { id: 'manus', icon: 'manus', glyph: '♧', sub: '通用 Agent' },
    { id: 'coze', icon: 'coze', glyph: '●', sub: '智能体平台' },
    { id: 'dify', icon: 'dify', glyph: 'D', sub: '开源工作流平台' },
    { id: 'autoglm', icon: 'zhipu', glyph: '◉', sub: '手机 Agent' }
  ];

  const TUT_CARD = {
    t1: ['AI 入门：从零开始', '认识人工智能'],
    t2: ['本地部署大模型', 'Ollama 上手'],
    t3: ['提示词工程', '让 AI 更懂你'],
    t4: ['搭建你的第一个 Agent', '不写代码也能搭'],
    t5: ['ComfyUI 入门', 'AI 绘图进阶']
  };

  const DIR_SUB = {
    huggingface: '开源模型社区 ↗', modelscope: '模型与数据集 ↗', siliconflow: '模型 API 服务 ↗',
    ollama: '本地模型运行 ↗', lmstudio: '桌面模型管理 ↗', openrouter: '多模型 API 聚合 ↗',
    chatgpt: '通用 AI 助手 ↗', claude: '长文写作助手 ↗', doubao: '国内直连助手 ↗',
    manus: '通用 Agent ↗', dify: 'Agent 与工作流平台 ↗', coze: '智能体开发平台 ↗',
    kimi: '长文档阅读助手 ↗', cursor: 'AI 代码编辑器 ↗', jimeng: '中文 AI 绘图 ↗',
    lmarena: '模型口碑排行 ↗', artificialanalysis: '能力与价格对比 ↗', wisemodel: '国产开源模型社区 ↗'
  };
  const DIR_RESOURCES = ['huggingface', 'modelscope', 'siliconflow', 'openrouter', 'ollama', 'lmstudio', 'lmarena', 'artificialanalysis', 'wisemodel'];
  const DIR_TOOLS = ['chatgpt', 'claude', 'doubao', 'kimi', 'cursor', 'jimeng', 'manus', 'dify', 'coze'];

  function dirLink(id) {
    const r = byId[id];
    if (!r) return '';
    return `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} <span>${esc(DIR_SUB[id] || '前往官网 ↗')}</span>${WINDOW_HINT}</a>`;
  }

  function renderHome() {
    stopHero();
    heroIdx = 0;
    heroBusy = false;

    const quick = QUICK.map((id) => byId[id]).filter(Boolean);
    const news = NEWS_LIST.slice(0, 5);
    const tuts = TUTORIALS.slice(0, 5);

    view.innerHTML = `
      <!-- Hero -->
      <section class="hero" aria-label="站点导览" aria-roledescription="轮播">
        <div class="hero-copy" id="heroCopy">${heroInner(HERO_SLIDES[0])}</div>
        <div class="hero-art" aria-hidden="true"></div>
        <div class="hero-pagination" role="group" aria-label="轮播页码">
          ${HERO_SLIDES.map((s, i) => `<button type="button" class="hero-dot${i === 0 ? ' selected' : ''}" data-hero-dot="${i}" aria-label="查看第 ${i + 1} 页：${esc(s.title)}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}
        </div>
        <span class="hero-index" id="heroIndex" aria-hidden="true">01 / ${pad(HERO_SLIDES.length)}</span>
      </section>

      <!-- 快速入口 -->
      <section class="quick-section section-panel" id="quick" aria-labelledby="quick-title">
        <div class="section-heading">
          <h2 id="quick-title"><span class="heading-mark" aria-hidden="true">◆</span>快速入口</h2>
          <a class="more-link" href="#/s/models">全部 ${RESOURCES.length} 个资源 <span aria-hidden="true">›</span></a>
        </div>
        <div class="quick-grid">
          ${quick.map((r) => {
            const m = QUICK_META[r.id] || { cls: '', glyph: r.name.slice(0, 1), label: r.cat };
            return `<a class="quick-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" title="${esc(r.name)} · ${esc(r.pitch)}">
              <span class="quick-logo ${m.cls}" aria-hidden="true">${m.glyph}</span>
              <strong>${esc(m.name || r.name)}</strong>
              <small>${esc(m.label)}</small>${WINDOW_HINT}
            </a>`;
          }).join('')}
        </div>
      </section>

      <!-- 资讯 / 工具 / Agent -->
      <div class="feature-grid">
        <section class="news-panel section-panel" id="news" aria-labelledby="news-title">
          <div class="section-heading">
            <h2 id="news-title"><span class="heading-mark bars" aria-hidden="true">▥</span>AI 行业资讯</h2>
            <a class="more-link" href="#/s/news">更多 <span aria-hidden="true">›</span></a>
          </div>
          <div class="news-content">
            <img class="news-image" src="assets/ai-chip.webp" alt="AI 芯片科技视觉" width="480" height="480" loading="lazy" decoding="async" />
            <div class="news-list">
              ${news.map((n) => `
                <a class="news-item" href="#/n/${esc(n.id)}"><i aria-hidden="true"></i><span>${esc(n.title)}</span><time datetime="${esc(n.date)}">${esc(n.source)}</time></a>`).join('')}
            </div>
          </div>
        </section>

        <section class="tools-panel section-panel" id="tools" aria-labelledby="tools-title">
          <div class="section-heading">
            <h2 id="tools-title"><span class="heading-mark tool-mark" aria-hidden="true">✣</span>实用工具推荐</h2>
            <a class="more-link" href="#/s/tools">更多 <span aria-hidden="true">›</span></a>
          </div>
          <div class="mini-grid">
            ${HOME_TOOLS.map((t) => {
              const r = byId[t.id];
              if (!r) return '';
              return `<a class="mini-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
                <span class="mini-icon ${t.icon}" aria-hidden="true">${t.glyph}</span>
                <span><strong>${esc(r.name)}</strong><small>${esc(t.sub)}</small>${WINDOW_HINT}</span>
              </a>`;
            }).join('')}
          </div>
        </section>

        <section class="agents-panel section-panel" id="agents" aria-labelledby="agents-title">
          <div class="section-heading">
            <h2 id="agents-title"><span class="heading-mark trophy" aria-hidden="true">♜</span>热门 Agent 推荐</h2>
            <a class="more-link" href="#/s/agents">更多 <span aria-hidden="true">›</span></a>
          </div>
          <div class="mini-grid">
            ${HOME_AGENTS.map((t) => {
              const r = byId[t.id];
              if (!r) return '';
              return `<a class="mini-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
                <span class="mini-icon ${t.icon}" aria-hidden="true">${t.glyph}</span>
                <span><strong>${esc(r.name)}</strong><small>${esc(t.sub)}</small>${WINDOW_HINT}</span>
              </a>`;
            }).join('')}
          </div>
        </section>
      </div>

      <!-- 教程 + 成长路线 -->
      <div class="bottom-grid">
        <section class="tutorial-panel section-panel" id="tutorials" aria-labelledby="tutorial-title">
          <div class="section-heading">
            <h2 id="tutorial-title"><span class="heading-mark cap" aria-hidden="true">◆</span>精选教程</h2>
            <a class="more-link" href="#/s/tutorials">更多 <span aria-hidden="true">›</span></a>
          </div>
          <div class="tutorial-grid">
            ${tuts.map((t, i) => {
              const card = TUT_CARD[t.id] || [t.title, t.level];
              return `<a class="tutorial-card" href="#/t/${esc(t.id)}">
                <img src="assets/${esc(t.cover || `tutorial-${i + 1}.v2.webp`)}" alt="${esc(card[0])} 课程缩略图" width="1280" height="704" loading="lazy" decoding="async" />
                <strong>${esc(card[0])}</strong>
                <small>${esc(card[1])} · ${t.steps.length} 步操作</small>
              </a>`;
            }).join('')}
          </div>
        </section>

        <a class="roadmap-card" id="learning-path" href="#/s/tutorials">
          <span class="roadmap-kicker">START YOUR AI JOURNEY</span>
          <strong>AI 新手成长路线图</strong>
          <span class="roadmap-description">从入门到精通，开启你的 AI 之旅</span>
          <span class="roadmap-button">立即查看 <b aria-hidden="true">→</b></span>
          <span class="roadmap-steps" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </a>
      </div>

      <!-- 资源索引 -->
      <section class="directory-section" id="resource-directory" aria-labelledby="dir-res-title">
        <div class="directory-heading">
          <span>RESOURCE INDEX / 01</span>
          <h2 id="dir-res-title">AI 资源索引</h2>
          <p>从模型、工具到部署平台，按用途发现值得收藏的资源。</p>
        </div>
        <div class="directory-links">${DIR_RESOURCES.map(dirLink).join('')}</div>
      </section>

      <!-- 行业观察 -->
      <section class="directory-section" id="observations" aria-labelledby="dir-obs-title">
        <div class="directory-heading">
          <span>07 / INSIGHTS</span>
          <h2 id="dir-obs-title">行业观察</h2>
          <p>编辑部整理的趋势、专题与观点。不追热点，只留下值得回看的东西。</p>
        </div>
        <div class="observation-note">
          <strong>编辑说明</strong>
          <span>本栏目不是新闻转载区：我们核查来源、区分事实与判断，并标注信息核实日期。涉及产品、价格与政策的判断请以官方信息为准。</span>
        </div>
        <div class="home-ins-grid">
          ${INSIGHTS.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map((x) => `
            <a class="home-ins-card" href="#/i/${esc(x.id)}">
              <span class="hi-meta">${fmtDate(x.date)} · ${esc(x.cat)} · 阅读约 ${esc(x.read)}</span>
              <span class="hi-title">${x.featured ? '<em class="ins-badge">精选</em>' : ''}${esc(x.title)}</span>
              <span class="hi-sum">${esc(x.summary)}</span>
            </a>`).join('')}
        </div>
        <div class="home-ins-more"><a href="#/s/insights">按分类、专题与月份浏览全部观察 <span aria-hidden="true">→</span></a></div>
      </section>

      <!-- 工具与 Agent 索引 -->
      <section class="directory-section" id="tool-directory" aria-labelledby="dir-tool-title">
        <div class="directory-heading">
          <span>TOOLS / 03</span>
          <h2 id="dir-tool-title">工具与 Agent 索引</h2>
          <p>按具体任务寻找合适的 AI 产品和智能体平台。</p>
        </div>
        <div class="directory-links">${DIR_TOOLS.map(dirLink).join('')}</div>
      </section>
    `;

    state.section = null;
    markNav('home');
    setMeta(DEFAULT_TITLE, DEFAULT_DESC);

    /* Hero 悬停 / 聚焦时暂停，离开恢复 */
    const hero = $('.hero', view);
    if (hero) {
      hero.addEventListener('mouseenter', stopHero);
      hero.addEventListener('mouseleave', restartHero);
      hero.addEventListener('focusin', stopHero);
      hero.addEventListener('focusout', (e) => {
        if (!hero.contains(e.relatedTarget)) restartHero();
      });
    }
    startHero();
  }


  /* ---------------- 栏目页 ---------------- */
  const state = {
    section: null,
    filters: { cat: '全部', fee: '全部', region: '全部', insightCat: '全部观察', insightMonth: '全部月份', insightTopic: '全部专题' }
  };

  function chipSet(label, key, values, labelOf) {
    const cur = state.filters[key];
    return `<div class="filter-set" role="group" aria-label="${esc(label)}筛选"><span>${label}</span>` +
      values.map((v) => `<button class="f-chip${v === cur ? ' on' : ''}" type="button" data-filter="${key}" data-value="${esc(v)}" aria-pressed="${v === cur}">${esc(labelOf ? labelOf(v) : v)}</button>`).join('') +
      `</div>`;
  }

  function resRow(r, i) {
    return `<a class="res-row" href="#/r/${esc(r.id)}">
      <span class="r-no" aria-hidden="true">${pad(i + 1)}</span>
      <span class="r-name"><b>${esc(r.name)}</b> <em>${esc(r.en)}</em></span>
      <span class="r-pitch">${esc(r.pitch)}</span>
      <span class="r-fee fee-${feeClass(r.fee)}">${esc(r.fee)}</span>
      <span class="r-region">${esc(r.region)}</span>
      <span class="r-go" aria-hidden="true">→</span>
    </a>`;
  }

  function svHead(sec, count) {
    return `
      <div class="sv-head">
        <div class="sv-kicker">${esc(sec.no)} / ${esc(sec.en)}</div>
        <div class="sv-title-row">
          <h1>${esc(sec.title)}</h1>
          <span class="sv-count">${esc(count)}</span>
        </div>
        <p class="sv-desc">${esc(sec.desc)}</p>
      </div>`;
  }

  function renderSection(sec) {
    if (sec.kind === 'resource') {
      const all = RESOURCES.filter((r) => r.type === sec.type);
      const cats = ['全部', ...Array.from(new Set(all.map((r) => r.cat)))];
      const fees = ['全部', '免费', '免费+付费', '按量付费', '付费'];
      const regions = ['全部', '国内', '国际'];
      const f = state.filters;
      const list = all.filter((r) =>
        (f.cat === '全部' || r.cat === f.cat) &&
        (f.fee === '全部' || r.fee === f.fee) &&
        (f.region === '全部' || r.region === f.region)
      );

      view.innerHTML = `
        ${svHead(sec, list.length + ' / ' + all.length + ' 个资源')}
        <div class="filters">
          ${chipSet('分类', 'cat', cats)}
          ${chipSet('费用', 'fee', fees)}
          ${chipSet('地区', 'region', regions)}
        </div>
        <div class="res-list" aria-live="polite">
          ${list.length
            ? list.map((r, i) => resRow(r, i)).join('')
            : '<div class="empty"><b>这个组合下暂时没有资源</b>换一个筛选条件，或者把分类切回“全部”。</div>'}
        </div>`;
      setMeta(`${sec.title} · AI 探索站`, sec.desc);
      return;
    }

    if (sec.kind === 'news') {
      view.innerHTML = `
        ${svHead(sec, NEWS_LIST.length + ' 条资讯')}
        <p class="list-note">资讯由公开 RSS 自动聚合，最近更新于 ${esc(fmtDate(NEWS_UPDATED_AT || META.updated))}。标题与摘录版权归原作者与来源媒体所有，点击条目查看来源并跳转原文。</p>
        <div class="news-rows">
          ${NEWS_LIST.map((n) => `
            <a class="news-row" href="#/n/${esc(n.id)}">
              <div class="nr-date"><time datetime="${esc(n.date)}">${fmtDate(n.date)}</time><span class="tag">${esc(n.tag)}</span><span class="nr-src">${esc(n.source)}</span></div>
              <div>
                <h3 class="nr-title">${esc(n.title)}</h3>
                ${n.summary ? `<p class="nr-sum">${esc(n.summary)}</p>` : ''}
              </div>
            </a>`).join('')}
        </div>`;
      setMeta(`${sec.title} · AI 探索站`, sec.desc);
      return;
    }

    if (sec.kind === 'tutorial') {
      view.innerHTML = `
        ${svHead(sec, TUTORIALS.length + ' 份操作手册')}
        <p class="list-note">每篇都是可以直接照着做的操作文档：分步说明 + 可复制的命令 / 提示词 + 做完检查 + 常见翻车点，末尾附官方文档与视频。最近更新于 ${fmtDate(META.updated)}。</p>
        <div class="tut-tiles">
          ${TUTORIALS.map((t, i) => `
            <a class="tut-tile" href="#/t/${esc(t.id)}">
              <img src="assets/${esc(t.cover || `tutorial-${(i % 5) + 1}.v2.webp`)}" alt="${esc(t.title)} 封面" width="1280" height="704" loading="lazy" decoding="async" />
              <span class="tt-title">${esc(t.no)} · ${esc(t.title)}</span>
              <span class="tt-sum">${esc(t.summary)}</span>
              <span class="tt-meta">${t.minutes} 分钟 · ${esc(t.level)} · ${t.steps.length} 步${t.videos && t.videos.length ? ' · 附视频' : ''}</span>
            </a>`).join('')}
        </div>`;
      setMeta(`${sec.title} · AI 探索站`, sec.desc);
      return;
    }

    if (sec.kind === 'insight') {
      const cats = typeof INSIGHT_CATS !== 'undefined' ? INSIGHT_CATS : ['趋势观察', '技术专题', '开源生态', '应用实践', '工具评测', '产业观察'];
      const topics = typeof INSIGHT_TOPICS !== 'undefined' ? INSIGHT_TOPICS : [];
      const months = Array.from(new Set(INSIGHTS.map((x) => x.date.slice(0, 7)))).sort().reverse();
      const f = state.filters;
      const list = INSIGHTS.filter((x) =>
        (f.insightCat === '全部观察' || x.cat === f.insightCat) &&
        (f.insightMonth === '全部月份' || x.date.slice(0, 7) === f.insightMonth) &&
        (f.insightTopic === '全部专题' || x.topic === f.insightTopic)
      ).sort((a, b) => b.date.localeCompare(a.date));
      const thisMonth = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 7);
      const monthCount = INSIGHTS.filter((x) => x.date.slice(0, 7) === thisMonth).length;
      const featured = INSIGHTS.filter((x) => x.monthly).sort((a, b) => b.date.localeCompare(a.date))[0];
      const noFilter = f.insightCat === '全部观察' && f.insightMonth === '全部月份' && f.insightTopic === '全部专题';
      const gridList = noFilter && featured ? list.filter((x) => x.id !== featured.id) : list;

      view.innerHTML = `
        ${svHead(sec, `${INSIGHTS.length} 篇观察 · 本月 ${monthCount} 篇`)}
        <div class="ins-filters">
          ${chipSet('分类', 'insightCat', ['全部观察', ...cats])}
          ${chipSet('归档', 'insightMonth', ['全部月份', ...months], (v) => v === '全部月份' ? v : fmtMonth(v))}
          ${chipSet('专题', 'insightTopic', ['全部专题', ...topics])}
        </div>
        ${noFilter && featured ? `
          <div class="ins-featured-head"><span>月度行业观察 / 专栏精选</span></div>
          <a class="ins-featured" href="#/i/${esc(featured.id)}">
            <span class="ins-meta"><em class="ins-badge">月度专题</em>${fmtDate(featured.date)} · 阅读约 ${esc(featured.read)}</span>
            <span class="ins-f-title">${esc(featured.title)}</span>
            <span class="ins-f-sum">${esc(featured.summary)}</span>
            <span class="ins-f-cta">阅读本期月度观察 <span aria-hidden="true">→</span></span>
          </a>` : ''}
        <div class="ins-count-line">${noFilter && featured ? `月度精选已置顶 · 下方 ${gridList.length} 篇` : `当前显示 ${list.length} / ${INSIGHTS.length} 篇`}${noFilter ? ' · 按发布日期倒序，点击任意一篇查看结论、依据与参考资料' : ''}</div>
        <div class="ins-grid">
          ${gridList.length ? gridList.map((x) => `
            <a class="ins-card" href="#/i/${esc(x.id)}">
              <span class="ins-meta">${x.featured ? '<em class="ins-badge">精选</em>' : ''}${x.monthly ? '<em class="ins-badge alt">月度观察</em>' : ''}${fmtDate(x.date)} · ${esc(x.cat)} · 阅读约 ${esc(x.read)}</span>
              <h3>${esc(x.title)}</h3>
              <p>${esc(x.summary)}</p>
              <span class="ins-foot">专题：${esc(x.topic || '行业趋势')} · ${x.updated ? '更新于 ' + fmtDate(x.updated) : '核实于 ' + fmtDate(x.verified || x.date)}</span>
            </a>`).join('') : '<p class="ins-empty">该筛选下暂无文章，试试切换分类、归档月份或专题。</p>'}
        </div>`;
      setMeta(`${sec.title} · AI 探索站`, sec.desc);
    }
  }

  /* ---------------- 说明页 / 404 ---------------- */
  function emailHtml() {
    if (SITE_CFG.email) return `<a href="mailto:${esc(SITE_CFG.email)}">${esc(SITE_CFG.email)}</a>`;
    if (SITE_CFG.repo) {
      const issues = SITE_CFG.repo.replace(/\/+$/, '') + '/issues';
      return `<a href="${esc(issues)}" target="_blank" rel="noopener noreferrer">GitHub Issues${WINDOW_HINT}</a>`;
    }
    return '站点联系渠道（尚未配置，请站长在 js/site.js 中填写 SITE.email 或 SITE.repo）';
  }

  function renderPage(page) {
    const mail = emailHtml();
    const fill = (text) => esc(text).replace(/\{\{email\}\}/g, mail);
    const blocks = page.blocks.map((b) => {
      let inner = '';
      if (b.p) inner += `<p>${fill(b.p)}</p>`;
      if (b.ul) inner += `<ul>${b.ul.map((i) => `<li>${fill(i)}</li>`).join('')}</ul>`;
      if (b.ol) inner += `<ol>${b.ol.map((i) => `<li>${fill(i)}</li>`).join('')}</ol>`;
      return `<section class="prose-block"><h2>${esc(b.h)}</h2>${inner}</section>`;
    }).join('');

    view.innerHTML = `
      <article class="page-view">
        <header class="page-head">
          <div class="page-kicker">${esc(page.no)} / ${esc(page.en)}</div>
          <h1>${esc(page.title)}</h1>
          <p class="page-desc">${esc(page.desc)}</p>
          <p class="page-updated">最近更新：${fmtDate(page.updated)}</p>
        </header>
        ${blocks}
        <footer class="page-foot">
          <span>AI 探索站 · 本页内容以最新版本为准</span>
          <a href="#/p/feedback">有疑问？意见反馈 →</a>
        </footer>
      </article>`;
    state.section = null;
    markNav(null);
    setMeta(`${page.title} · AI 探索站`, page.desc);
  }

  function renderNotFound() {
    view.innerHTML = `
      <section class="error-page" aria-labelledby="err-title">
        <p class="error-code">404 / NOT FOUND</p>
        <h1 id="err-title">这个页面走丢了</h1>
        <p>你访问的栏目或页面不存在，也可能是链接已经调整。可以回到首页重新开始，或者直接去找工具。</p>
        <div class="error-actions">
          <a class="primary-button" href="#/">回到首页 <span aria-hidden="true">→</span></a>
          <a class="error-secondary" href="#/s/tools">浏览 AI 工具</a>
        </div>
      </section>`;
    state.section = null;
    markNav(null);
    setMeta('页面不存在 · AI 探索站', '你访问的页面不存在，请返回 AI 探索站首页。');
  }

  /* 各类型资源关联的教程 */
  const TUT_BY_TYPE = {
    tool: ['t1', 't3'],
    model: ['t6', 't1'],
    agent: ['t4', 't3'],
    local: ['t2', 't5']
  };

  /* ---------------- 资源详情页（整页） ---------------- */
  function renderResource(r) {
    const sec = secByType[r.type];
    const secTitle = sec ? sec.title : 'AI 资源';
    const secId = sec ? sec.id : 'tools';
    const related = RESOURCES
      .filter((x) => x.id !== r.id && x.type === r.type && x.cat === r.cat)
      .concat(RESOURCES.filter((x) => x.id !== r.id && x.type === r.type && x.cat !== r.cat))
      .slice(0, 6);
    const tuts = (TUT_BY_TYPE[r.type] || [])
      .map((tid) => TUTORIALS.find((t) => t.id === tid))
      .filter(Boolean);
    const peers = RESOURCES.filter((x) => x.type === r.type);
    const pi = peers.findIndex((x) => x.id === r.id);
    const prev = peers[pi - 1];
    const next = peers[pi + 1];

    const facts = [
      ['费用', r.fee], ['开放属性', r.open], ['可用地区', r.region],
      ['语言', r.lang], ['最近核验', fmtDate(r.verified)],
      ['平台支持', r.type === 'local' ? '桌面 / 服务器' : '网页 / 客户端']
    ];

    const sections = [
      {
        id: 'res-facts', title: '资源档案',
        inner: `<dl class="d-facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <div class="guide-cta"><a class="primary-button" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">前往官网 <span aria-hidden="true">↗</span>${WINDOW_HINT}</a></div>
          <div class="res-tags"><b>标签</b><div class="d-chips">${(r.tags || []).map((t) => `<span class="d-chip">${esc(t)}</span>`).join('')}</div></div>
          <p class="d-note">费用、可用地区、语言与模型能力都可能变化，以上信息核验于 ${esc(fmtDate(r.verified))}；请以官网最新说明为准。</p>`
      },
      ...(tuts.length ? [{
        id: 'res-tuts', title: '相关教程',
        inner: `<p>照着做一遍，比只看介绍更快上手。每篇都含分步说明、可复制命令与常见翻车点。</p>
          <ul class="gr-list">${tuts.map((t) => `<li><a href="#/t/${esc(t.id)}">${esc(t.no)} · ${esc(t.title)} <small>${esc(t.level)} · ${t.steps.length} 步</small></a></li>`).join('')}</ul>`
      }] : []),
      ...(related.length ? [{
        id: 'res-related', title: '相似资源',
        inner: `<p>同栏目下可以对比着看的资源，优先同分类，其次同类目。</p>
          <ul class="gr-list">${related.map((x) => `<li><a href="#/r/${esc(x.id)}">${esc(x.name)} <small>${esc(x.cat)} · ${esc(x.fee)}</small></a></li>`).join('')}</ul>`
      }] : [])
    ];

    const toc = sections.map((s, i) => `<button type="button" class="toc-link" data-goto="${s.id}"><span>${pad(i + 1)}</span>${s.title}</button>`).join('');
    const secHtml = (s, i) => `
      <section class="guide-step" id="${s.id}" tabindex="-1" aria-labelledby="${s.id}-h">
        <div class="gs-head"><span class="gs-num" aria-hidden="true">${pad(i + 1)}</span><h2 id="${s.id}-h">${s.title}</h2></div>
        ${s.inner}
      </section>`;

    view.innerHTML = `
      <article class="guide">
        <nav class="guide-crumb" aria-label="面包屑"><a href="#/s/${esc(secId)}">← 全部${esc(secTitle)}</a><span aria-hidden="true">/</span><span>${esc(r.cat)}</span></nav>
        <header class="guide-head">
          <p class="guide-kicker">${esc(sec ? sec.no : '03')} / ${esc(sec ? sec.en : 'RESOURCES')} · ${esc(r.cat)}</p>
          <h1>${esc(r.name)}</h1>
          <p class="guide-lead">${esc(r.pitch)}</p>
          <ul class="guide-meta">
            <li>${esc(r.en)}</li><li>${esc(r.fee)}</li><li>${esc(r.region)}</li>
            <li>最近核验 <time datetime="${esc(r.verified)}">${fmtDate(r.verified)}</time></li>
          </ul>
        </header>

        <div class="guide-facts">
          <div class="guide-fact"><b>先说结论</b><p>${esc(r.why || r.pitch)}</p></div>
          <div class="guide-fact"><b>什么情况下用</b><p>${esc(r.scene)}</p></div>
        </div>

        <div class="guide-layout">
          <aside class="guide-toc" aria-label="本页目录">
            <div class="gt-title">本页目录</div>
            <nav class="gt-list">${toc}</nav>
          </aside>
          <div class="guide-main">
            ${sections.map(secHtml).join('')}
            <nav class="guide-pager" aria-label="资源导航">
              ${prev
                ? `<a class="gp-prev" href="#/r/${esc(prev.id)}"><small>← 上一个资源</small><span>${esc(prev.name)}</span></a>`
                : `<a class="gp-prev" href="#/s/${esc(secId)}"><small>← 返回</small><span>全部${esc(secTitle)}</span></a>`}
              ${next
                ? `<a class="gp-next" href="#/r/${esc(next.id)}"><small>下一个资源 →</small><span>${esc(next.name)}</span></a>`
                : `<a class="gp-next" href="#/s/${esc(secId)}"><small>已是最后一个 →</small><span>返回全部${esc(secTitle)}</span></a>`}
            </nav>
          </div>
        </div>
      </article>`;

    state.section = null;
    markNav(secId);
    setMeta(`${r.name} · ${secTitle} · AI 探索站`, `${r.pitch}（${r.cat} · ${r.fee} · ${r.region}，核验于 ${fmtDate(r.verified)}）`);
  }

  /* ---------------- 教程详情页（操作手册） ---------------- */
  function codeCard(c) {
    const label = c.label || '代码 / 命令';
    return `<figure class="code-card">
      <figcaption><span>${esc(label)}</span><button class="code-copy" type="button" data-copy aria-label="复制：${esc(label)}">复制</button></figcaption>
      <pre tabindex="0" role="region" aria-label="${esc(label)}"><code>${esc(c.text)}</code></pre>
    </figure>`;
  }

  function renderTutorial(t) {
    const idx = TUTORIALS.findIndex((x) => x.id === t.id);
    const prev = TUTORIALS[idx - 1];
    const next = TUTORIALS[idx + 1];
    const steps = t.steps || [];
    const tools = (t.tools || []).map((rid) => byId[rid]).filter(Boolean);
    const docs = t.docs || [];
    const videos = t.videos || [];

    const stepHtml = steps.map((s, i) => `
      <section class="guide-step" id="step-${i + 1}" tabindex="-1" aria-labelledby="step-h-${i + 1}">
        <div class="gs-head">
          <span class="gs-num" aria-hidden="true">${pad(i + 1)}</span>
          <h2 id="step-h-${i + 1}">${esc(s.h)}</h2>
        </div>
        ${(s.p || []).map((x) => `<p>${esc(x)}</p>`).join('')}
        ${s.list ? `<ul class="gs-list">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${s.code ? s.code.map((c) => codeCard(c)).join('') : ''}
        ${(s.p2 || []).map((x) => `<p>${esc(x)}</p>`).join('')}
        ${s.tip ? `<div class="callout callout-tip"><b>小贴士</b><p>${esc(s.tip)}</p></div>` : ''}
        ${s.check ? `<div class="callout callout-check"><b>做完检查</b><p>${esc(s.check)}</p></div>` : ''}
      </section>`).join('');

    const tocHtml = [
      `<button type="button" class="toc-link" data-goto="tut-start"><span>00</span>开始前准备</button>`,
      ...steps.map((s, i) => `<button type="button" class="toc-link" data-goto="step-${i + 1}"><span>${pad(i + 1)}</span>${esc(s.h)}</button>`),
      `<button type="button" class="toc-link" data-goto="tut-pitfalls"><span>!</span>常见翻车点</button>`,
      `<button type="button" class="toc-link" data-goto="tut-res"><span>▸</span>文档与视频</button>`
    ].join('');

    view.innerHTML = `
      <article class="guide">
        <nav class="guide-crumb" aria-label="面包屑"><a href="#/s/tutorials">← 全部学习教程</a><span aria-hidden="true">/</span><span>${esc(t.no)}</span></nav>
        <header class="guide-head">
          <p class="guide-kicker">学习教程 · 操作手册 · ${esc(t.level)}</p>
          <h1>${esc(t.title)}</h1>
          <p class="guide-lead">${esc(t.summary)}</p>
          <ul class="guide-meta">
            <li>约 ${t.minutes} 分钟</li>
            <li>${steps.length} 步操作</li>
            <li>${esc(t.level)}</li>
            <li>最近更新 <time datetime="${esc(t.updated)}">${fmtDate(t.updated)}</time></li>
          </ul>
        </header>

        <div class="guide-facts">
          <div class="guide-fact"><b>适合谁</b><p>${esc(t.audience)}</p></div>
          <div class="guide-fact"><b>学完你能</b><p>${esc(t.outcome)}</p></div>
        </div>

        <div class="guide-layout">
          <aside class="guide-toc" aria-label="本页目录">
            <div class="gt-title">本页目录</div>
            <nav class="gt-list">${tocHtml}</nav>
          </aside>
          <div class="guide-main">
            <section class="guide-start" id="tut-start" tabindex="-1">
              <h2>开始前准备</h2>
              <p>${esc(t.prep)}</p>
              ${tools.length ? `<div class="gs-tools"><span>会用到</span>${tools.map((r) => `<a class="d-chip" href="#/r/${esc(r.id)}">${esc(r.name)}</a>`).join('')}</div>` : ''}
            </section>

            ${stepHtml}

            <section class="guide-pitfalls" id="tut-pitfalls" tabindex="-1">
              <h2>常见翻车点</h2>
              <ul>${(t.pitfalls || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
            </section>

            <section class="guide-res" id="tut-res" tabindex="-1">
              <h2>官方文档与视频</h2>
              <div class="gr-grid">
                <div class="gr-col">
                  <h3>官方文档 / 延伸阅读</h3>
                  <ul class="gr-list">${docs.map((d) => `<li><a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.label)} <span aria-hidden="true">↗</span>${WINDOW_HINT}</a></li>`).join('')}</ul>
                </div>
                <div class="gr-col">
                  <h3>视频教程</h3>
                  ${videos.length
                    ? `<ul class="gr-list">${videos.map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.label)} <small>${esc(v.src || '视频')}${v.meta ? ' · ' + esc(v.meta) : ''}</small> <span aria-hidden="true">↗</span>${WINDOW_HINT}</a></li>`).join('')}</ul>`
                    : `<p class="gr-none">这一课暂未收录固定视频：视频平台内容更替快，固定链接容易失效。可以按关键词在 B 站找近期演示，对照本文步骤操作。</p>`}
                  ${t.videoSearch ? `<a class="gr-search" href="https://search.bilibili.com/all?keyword=${encodeURIComponent(t.videoSearch)}" target="_blank" rel="noopener noreferrer">在 B 站搜索「${esc(t.videoSearch)}」 <span aria-hidden="true">↗</span>${WINDOW_HINT}</a>` : ''}
                </div>
              </div>
              <p class="d-note">本文为 AI 探索站编辑部整理的操作文档，不替代官方文档；软件界面与步骤可能随版本变化，遇到不一致时以官方说明为准。视频与文档链接指向第三方平台，版权归原作者所有。</p>
            </section>

            <nav class="guide-pager" aria-label="教程导航">
              ${prev
                ? `<a class="gp-prev" href="#/t/${esc(prev.id)}"><small>← 上一篇 · ${esc(prev.no)}</small><span>${esc(prev.title)}</span></a>`
                : `<a class="gp-prev" href="#/s/tutorials"><small>← 返回</small><span>全部学习教程</span></a>`}
              ${next
                ? `<a class="gp-next" href="#/t/${esc(next.id)}"><small>下一篇 · ${esc(next.no)} →</small><span>${esc(next.title)}</span></a>`
                : `<a class="gp-next" href="#/s/tutorials"><small>已是最后一篇 →</small><span>返回全部教程，挑一篇动手</span></a>`}
            </nav>
          </div>
        </div>
        <span class="sr-only" id="copyStatus" role="status" aria-live="polite"></span>
      </article>`;

    state.section = null;
    markNav('tutorials');
    setMeta(`${t.title} · 学习教程 · AI 探索站`, `${t.summary}（${steps.length} 步操作手册，含可复制命令与提示词）`);
  }

  /* ---------------- 资讯详情页（整页） ---------------- */
  function renderNews(n) {
    const idx = NEWS_LIST.findIndex((x) => x.id === n.id);
    const prev = NEWS_LIST[idx - 1];
    const next = NEWS_LIST[idx + 1];
    const more = NEWS_LIST
      .filter((x) => x.id !== n.id && (x.source === n.source || x.tag === n.tag))
      .slice(0, 6);
    const brief = n.summary || '该来源的 RSS 未提供摘要，标题与完整内容请点击「阅读原文」查看。';

    const facts = [
      ['发布日期', fmtDate(n.date)], ['来源媒体', n.source],
      ['内容标签', n.tag], ['资讯库更新', fmtDate(NEWS_UPDATED_AT || META.updated)]
    ];

    const sections = [
      {
        id: 'news-src', title: '来源信息',
        inner: `<dl class="d-facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${n.url ? `<div class="guide-cta"><a class="primary-button" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">阅读原文 <span aria-hidden="true">↗</span>${WINDOW_HINT}</a></div>` : ''}
          <p class="d-note">标题与摘录来自 ${esc(n.source)} 的公开 RSS，由程序自动聚合、自动截取，本站不转载全文；版权归原作者与来源媒体所有，完整内容请阅读原文。</p>`
      },
      ...(more.length ? [{
        id: 'news-more', title: '同期资讯',
        inner: `<p>来自同一来源或同一标签的近期条目，资讯库自动更新于 ${esc(fmtDate(NEWS_UPDATED_AT || META.updated))}。</p>
          <ul class="gr-list">${more.map((x) => `<li><a href="#/n/${esc(x.id)}">${esc(x.title)} <small>${esc(x.source)} · ${fmtDate(x.date)}</small></a></li>`).join('')}</ul>`
      }] : [])
    ];

    const toc = sections.map((s, i) => `<button type="button" class="toc-link" data-goto="${s.id}"><span>${pad(i + 1)}</span>${s.title}</button>`).join('');

    view.innerHTML = `
      <article class="guide">
        <nav class="guide-crumb" aria-label="面包屑"><a href="#/s/news">← 全部 AI 资讯</a><span aria-hidden="true">/</span><span>${esc(n.tag)}</span></nav>
        <header class="guide-head">
          <p class="guide-kicker">AI 资讯 · 公开 RSS 索引 · ${esc(n.tag)}</p>
          <h1>${esc(n.title)}</h1>
          <p class="guide-lead">${esc(brief)}</p>
          <ul class="guide-meta">
            <li><time datetime="${esc(n.date)}">${fmtDate(n.date)}</time></li>
            <li>来源 ${esc(n.source)}</li><li>${esc(n.tag)}</li>
            <li>资讯库更新 ${esc(fmtDate(NEWS_UPDATED_AT || META.updated))}</li>
          </ul>
        </header>

        <div class="guide-facts">
          <div class="guide-fact"><b>内容提要</b><p>${esc(brief)}</p></div>
          <div class="guide-fact"><b>阅读前须知</b><p>本站只做标题与摘要索引，不转载全文。摘要由 RSS 自动截取，可能不完整或含截断符号；涉及产品、价格与政策的判断请以来源媒体与官方最新说明为准。</p></div>
        </div>

        <div class="guide-layout">
          <aside class="guide-toc" aria-label="本页目录">
            <div class="gt-title">本页目录</div>
            <nav class="gt-list">${toc}</nav>
          </aside>
          <div class="guide-main">
            ${sections.map((s, i) => `
              <section class="guide-step" id="${s.id}" tabindex="-1" aria-labelledby="${s.id}-h">
                <div class="gs-head"><span class="gs-num" aria-hidden="true">${pad(i + 1)}</span><h2 id="${s.id}-h">${s.title}</h2></div>
                ${s.inner}
              </section>`).join('')}
            <nav class="guide-pager" aria-label="资讯导航">
              ${prev
                ? `<a class="gp-prev" href="#/n/${esc(prev.id)}"><small>← 较新一条 · ${fmtDate(prev.date)}</small><span>${esc(prev.title)}</span></a>`
                : `<a class="gp-prev" href="#/s/news"><small>← 返回</small><span>全部 AI 资讯</span></a>`}
              ${next
                ? `<a class="gp-next" href="#/n/${esc(next.id)}"><small>较早一条 · ${fmtDate(next.date)} →</small><span>${esc(next.title)}</span></a>`
                : `<a class="gp-next" href="#/s/news"><small>已是最后一条 →</small><span>返回全部资讯</span></a>`}
            </nav>
          </div>
        </div>
      </article>`;

    state.section = null;
    markNav('news');
    setMeta(`${n.title} · AI 资讯 · AI 探索站`, `${brief}（来源：${n.source} · ${fmtDate(n.date)}）`);
  }

  function renderInsight(x) {
    const ordered = INSIGHTS.slice().sort((a, b) => b.date.localeCompare(a.date));
    const idx = ordered.findIndex((o) => o.id === x.id);
    const prev = ordered[idx - 1];
    const next = ordered[idx + 1];
    const related = INSIGHTS
      .filter((o) => o.id !== x.id)
      .map((o) => ({ o, score: (o.topic === x.topic ? 2 : 0) + (o.cat === x.cat ? 1 : 0) }))
      .sort((a, b) => b.score - a.score || b.o.date.localeCompare(a.o.date))
      .slice(0, 2)
      .map((v) => v.o);
    const badges = `${x.featured ? '<em class="ins-badge">精选</em>' : ''}${x.monthly ? '<em class="ins-badge alt">月度观察</em>' : ''}`;
    const sources = Array.isArray(x.sources) ? x.sources : [];
    const watch = Array.isArray(x.watch) ? x.watch : [];
    const points = Array.isArray(x.points) ? x.points : [];
    const body = Array.isArray(x.body) ? x.body : [];

    const toc = [
      points.length ? `<button type="button" class="toc-link" data-goto="ins-points"><span>01</span>核心要点</button>` : '',
      body.length ? `<button type="button" class="toc-link" data-goto="ins-body"><span>02</span>展开分析</button>` : '',
      x.limit ? `<button type="button" class="toc-link" data-goto="ins-limit"><span>03</span>局限与边界</button>` : '',
      watch.length ? `<button type="button" class="toc-link" data-goto="ins-watch"><span>04</span>接下来关注</button>` : '',
      `<button type="button" class="toc-link" data-goto="ins-refs"><span>05</span>参考资料</button>`,
      related.length ? `<button type="button" class="toc-link" data-goto="ins-related"><span>06</span>相关阅读</button>` : ''
    ].filter(Boolean).join('');

    const section = (id, num, title, inner) => `
      <section class="guide-step" id="${id}" tabindex="-1" aria-labelledby="${id}-h">
        <div class="gs-head"><span class="gs-num" aria-hidden="true">${num}</span><h2 id="${id}-h">${title}</h2></div>
        ${inner}
      </section>`;

    view.innerHTML = `
      <article class="guide">
        <nav class="guide-crumb" aria-label="面包屑"><a href="#/s/insights">← 全部行业观察</a><span aria-hidden="true">/</span><span>${esc(x.cat)}</span></nav>
        <header class="guide-head">
          <p class="guide-kicker">行业观察 · ${badges}${esc(x.cat)}</p>
          <h1>${esc(x.title)}</h1>
          <p class="guide-lead">${esc(x.summary)}</p>
          <ul class="guide-meta">
            <li>首次发布 <time datetime="${esc(x.date)}">${fmtDate(x.date)}</time></li>
            <li>阅读约 ${esc(x.read)}</li>
            <li>信息核实截止 <time datetime="${esc(x.verified || x.date)}">${fmtDate(x.verified || x.date)}</time></li>
            ${x.updated ? `<li>最近更新 <time datetime="${esc(x.updated)}">${fmtDate(x.updated)}</time></li>` : ''}
            <li>专题 ${esc(x.topic || '行业趋势')}</li>
          </ul>
        </header>

        <div class="guide-facts">
          <div class="guide-fact"><b>先说结论</b><p>${esc(x.takeaway || x.summary)}</p></div>
          <div class="guide-fact"><b>阅读前须知</b><p>本文区分已核实事实与编辑判断；涉及产品、价格、性能与政策等易变信息，请以官方最新说明为准。</p></div>
        </div>

        <div class="guide-layout">
          <aside class="guide-toc" aria-label="本页目录">
            <div class="gt-title">本页目录</div>
            <nav class="gt-list">${toc}</nav>
          </aside>
          <div class="guide-main">
            ${points.length ? section('ins-points', '01', '核心要点', `<ul class="gs-list">${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`) : ''}
            ${body.length ? section('ins-body', '02', '展开分析', body.map((p) => `<p>${esc(p)}</p>`).join('')) : ''}
            ${x.limit ? section('ins-limit', '03', '局限与边界', `<p>${esc(x.limit)}</p>`) : ''}
            ${watch.length ? section('ins-watch', '04', '接下来值得关注', `<ul class="gs-list">${watch.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>`) : ''}

            <section class="guide-res" id="ins-refs" tabindex="-1">
              <h2>参考资料与相关入口</h2>
              <div class="gr-grid">
                <div class="gr-col">
                  <h3>原始资料 / 延伸阅读</h3>
                  <ul class="gr-list">${sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} <small>${esc(s.note || '')}</small> <span aria-hidden="true">↗</span>${WINDOW_HINT}</a></li>`).join('')}</ul>
                  <div class="ins-tags"><span>专题：${esc(x.topic || '行业趋势')}</span>${(x.tags || []).map((t) => `<span>#${esc(t)}</span>`).join('')}</div>
                </div>
                <div class="gr-col">
                  <h3>信息说明</h3>
                  <p class="gr-none">首次发布日期 ${fmtDate(x.date)}，信息核实截止 ${fmtDate(x.verified || x.date)}${x.updated ? '，最近更新 ' + fmtDate(x.updated) : ''}。引用资料指向第三方站点，版权归原作者所有；本文为编辑部原创分析，不复制原文，仅供参考，不构成投资、采购或法律建议。</p>
                </div>
              </div>
            </section>

            ${related.length ? section('ins-related', '06', '相关阅读', `<div class="ins-related">${related.map((r) => `
              <a class="ins-rel" href="#/i/${esc(r.id)}"><span>${fmtDate(r.date)} · ${esc(r.cat)}</span><b>${esc(r.title)}</b></a>`).join('')}</div>`) : ''}

            <nav class="guide-pager" aria-label="观察导航">
              ${prev
                ? `<a class="gp-prev" href="#/i/${esc(prev.id)}"><small>← 更新一篇 · ${fmtDate(prev.date)}</small><span>${esc(prev.title)}</span></a>`
                : `<a class="gp-prev" href="#/s/insights"><small>← 返回</small><span>全部行业观察</span></a>`}
              ${next
                ? `<a class="gp-next" href="#/i/${esc(next.id)}"><small>更早一篇 · ${fmtDate(next.date)} →</small><span>${esc(next.title)}</span></a>`
                : `<a class="gp-next" href="#/s/insights"><small>已是最后一篇 →</small><span>返回全部观察，按分类与月份浏览</span></a>`}
            </nav>
          </div>
        </div>
      </article>`;

    state.section = null;
    markNav('insights');
    setMeta(`${x.title} · 行业观察 · AI 探索站`, `${x.summary}（分类：${x.cat} · 信息核实截止 ${fmtDate(x.verified || x.date)}）`);
  }

  /* ---------------- 搜索（顶栏内联） ---------------- */
  const SEARCH_INDEX = []
    .concat(RESOURCES.map((r) => {
      const sec = secByType[r.type];
      return {
        kind: sec ? sec.title : '资源', key: 'res', id: r.id,
        name: r.name, sub: r.fee + ' · ' + r.region,
        hay: [r.name, r.en, r.pitch, r.scene, r.cat, r.tags.join(' '), r.region, r.fee, r.open].join(' ').toLowerCase()
      };
    }))
    .concat(NEWS_LIST.map((n) => ({
      kind: 'AI 资讯', key: 'news', id: n.id, name: n.title, sub: n.source + ' · ' + fmtDate(n.date),
      hay: [n.title, n.summary, n.tag, n.source].join(' ').toLowerCase()
    })))
    .concat(TUTORIALS.map((t) => ({
      kind: '学习教程', key: 'tut', id: t.id, name: t.title, sub: t.minutes + ' 分钟 · ' + t.steps.length + ' 步操作 · ' + t.level,
      hay: [t.title, t.summary, t.level, t.audience, t.prep || '', t.outcome || '', (t.tools || []).join(' ')]
        .concat((t.steps || []).map((s) => [s.h, (s.p || []).join(' '), (s.p2 || []).join(' '), (s.list || []).join(' '), s.tip || '', s.check || '', (s.code || []).map((c) => c.text).join(' ')].join(' ')))
        .concat((t.docs || []).map((d) => d.label))
        .join(' ').toLowerCase()
    })))
    .concat(INSIGHTS.map((x) => ({
      kind: '行业观察', key: 'ins', id: x.id, name: x.title, sub: x.cat + ' · ' + x.read,
      hay: [x.title, x.summary, x.cat, x.topic || '', (x.tags || []).join(' '), x.takeaway || '', x.limit || '',
        (x.points || []).join(' '), (x.body || []).join(' '), (x.watch || []).join(' '),
        (x.sources || []).map((s) => s.label).join(' ')].join(' ').toLowerCase()
    })))
    .concat(PAGES_LIST.map((p) => ({
      kind: '站点页面', key: 'page', id: p.id, name: p.title, sub: '关于本站',
      hay: [p.title, p.desc, p.blocks.map((b) => [b.h, b.p || '', (b.ul || []).join(' '), (b.ol || []).join(' ')].join(' ')).join(' ')].join(' ').toLowerCase()
    })));

  const searchWrap = $('#searchWrap');
  const searchInput = $('#site-search');
  const searchResults = $('#search-results');
  const searchStatus = $('#searchStatus');
  const SUGGEST = ['本地部署', '免费', '开源', '画图', 'Agent', '教程', '隐私'];
  let searchMark = -1;

  function setSearchStatus(text) {
    if (searchStatus) searchStatus.textContent = text || '';
  }

  function closeSearch() {
    searchResults.hidden = true;
    searchResults.innerHTML = '';
    searchMark = -1;
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
  }

  function renderSearch(q) {
    const kw = q.trim().toLowerCase();
    searchMark = -1;
    if (!kw) {
      closeSearch();
      setSearchStatus('');
      return;
    }

    const all = SEARCH_INDEX.filter((it) => it.hay.indexOf(kw) !== -1);
    const hits = all.slice(0, 24);

    if (!all.length) {
      searchResults.innerHTML = `<div class="search-empty">没有找到「${esc(kw)}」，换个更口语的词试试：<div class="se-chips">${SUGGEST.map((w) => `<button class="se-chip" type="button" data-sug="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>`;
      searchResults.hidden = false;
      searchInput.setAttribute('aria-expanded', 'true');
      searchInput.removeAttribute('aria-activedescendant');
      setSearchStatus('没有找到相关结果');
      return;
    }

    const order = ['AI 工具', '模型资源', 'Agent 智能体', '本地部署', '学习教程', 'AI 资讯', '行业观察', '站点页面'];
    const grouped = {};
    hits.forEach((h) => { (grouped[h.kind] = grouped[h.kind] || []).push(h); });
    let html = `<div class="sr-head" role="presentation"><span>找到 ${all.length} 条结果${all.length > hits.length ? '（显示前 24 条）' : ''}</span><span>↑↓ 选择 · Enter 打开</span></div>`;
    let optIndex = 0;
    order.forEach((kind) => {
      if (!grouped[kind]) return;
      html += grouped[kind].map((h) => {
        optIndex++;
        return `<button class="search-result" type="button" role="option" id="sr-opt-${optIndex}" aria-selected="false" data-sr="${h.key}" data-id="${esc(h.id)}">
          <span class="sr-left"><span class="sr-k">${esc(kind)}</span><span class="sr-t">${esc(h.name)}</span></span>
          <small>${esc(h.sub)}</small>
        </button>`;
      }).join('');
    });
    searchResults.innerHTML = html;
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
    setSearchStatus(`找到 ${all.length} 条结果`);
  }

  function moveSearch(delta) {
    const items = $$('.search-result', searchResults);
    if (!items.length) return;
    searchMark = (searchMark + delta + items.length) % items.length;
    items.forEach((el, i) => {
      const on = i === searchMark;
      el.classList.toggle('on', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    searchInput.setAttribute('aria-activedescendant', items[searchMark].id);
    items[searchMark].scrollIntoView({ block: 'nearest' });
  }

  function runSearchItem(btn) {
    if (!btn) return;
    const k = btn.dataset.sr, id = btn.dataset.id;
    closeSearch();
    searchInput.value = '';
    searchInput.blur();
    if (k === 'res') location.hash = '#/r/' + id;
    else if (k === 'news') location.hash = '#/n/' + id;
    else if (k === 'tut') location.hash = '#/t/' + id;
    else if (k === 'ins') location.hash = '#/i/' + id;
    else if (k === 'page') location.hash = '#/p/' + id;
  }

  /* ---------------- 路由 ---------------- */
  function route() {
    closeSearch();
    stopHero();
    const raw = location.hash.replace(/^#/, '') || '/';
    const mSec = raw.match(/^\/s\/([\w-]+)(?:\?(.*))?$/);
    const mPage = raw.match(/^\/p\/([\w-]+)\/?$/);
    const mTut = raw.match(/^\/t\/([\w-]+)\/?$/);
    const mIns = raw.match(/^\/i\/([\w-]+)\/?$/);
    const mRes = raw.match(/^\/r\/([\w-]+)\/?$/);
    const mNews = raw.match(/^\/n\/([\w-]+)\/?$/);

    if (mSec) {
      const sec = secById[mSec[1]];
      if (!sec) { renderNotFound(); window.scrollTo(0, 0); return; }
      const q = new URLSearchParams(mSec[2] || '');
      state.section = sec.id;
      state.filters = {
        cat: q.get('cat') || '全部', fee: '全部', region: '全部',
        insightCat: q.get('cat') || '全部观察',
        insightMonth: q.get('month') || '全部月份',
        insightTopic: q.get('topic') || '全部专题'
      };
      markNav(sec.id);
      renderSection(sec);
    } else if (mPage) {
      const page = pageById[mPage[1]];
      if (!page) { renderNotFound(); window.scrollTo(0, 0); return; }
      renderPage(page);
    } else if (mTut) {
      const tut = TUTORIALS.find((x) => x.id === mTut[1]);
      if (!tut) { renderNotFound(); window.scrollTo(0, 0); return; }
      renderTutorial(tut);
    } else if (mIns) {
      const ins = INSIGHTS.find((x) => x.id === mIns[1]);
      if (!ins) { renderNotFound(); window.scrollTo(0, 0); return; }
      renderInsight(ins);
    } else if (mRes) {
      const r = byId[mRes[1]];
      if (!r) { renderNotFound(); window.scrollTo(0, 0); return; }
      renderResource(r);
    } else if (mNews) {
      const n = NEWS_LIST.find((x) => x.id === mNews[1]);
      if (!n) { renderNotFound(); window.scrollTo(0, 0); return; }
      renderNews(n);
    } else if (raw === '/' || raw === '' || raw === '/home') {
      renderHome();
    } else {
      renderNotFound();
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- 复制代码块 / 页内目录跳转 ---------------- */
  let copyTimer = null;
  function copyCode(btn) {
    const card = btn.closest('.code-card');
    const code = card ? card.querySelector('code') : null;
    if (!code) return;
    const text = code.textContent || '';
    const done = () => {
      btn.textContent = '已复制';
      btn.classList.add('done');
      const status = $('#copyStatus');
      if (status) status.textContent = '已复制到剪贴板';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { btn.textContent = '复制'; btn.classList.remove('done'); }, 1800);
    };
    const fail = () => { btn.textContent = '复制失败，请手动选中'; };
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) done(); else fail();
      } catch (err) { fail(); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function gotoAnchor(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
  }

  /* ---------------- 事件 ---------------- */
  document.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-hero-dot]');
    if (dot) { goHero(Number(dot.dataset.heroDot), true); return; }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) { e.preventDefault(); copyCode(copyBtn); return; }

    const tocBtn = e.target.closest('[data-goto]');
    if (tocBtn) { e.preventDefault(); gotoAnchor(tocBtn.dataset.goto); return; }

    const chip = e.target.closest('[data-filter]');
    if (chip) {
      state.filters[chip.dataset.filter] = chip.dataset.value;
      renderSection(secById[state.section]);
      return;
    }

    const sr = e.target.closest('.search-result');
    if (sr) { runSearchItem(sr); return; }

    const sug = e.target.closest('[data-sug]');
    if (sug) {
      searchInput.value = sug.dataset.sug;
      renderSearch(searchInput.value);
      searchInput.focus();
      return;
    }

    if (!e.target.closest('#searchWrap')) closeSearch();
  });

  let composing = false;
  searchInput.addEventListener('compositionstart', () => { composing = true; });
  searchInput.addEventListener('compositionend', () => { composing = false; renderSearch(searchInput.value); });
  searchInput.addEventListener('input', (e) => {
    if (composing || e.isComposing) return;
    renderSearch(searchInput.value);
  });
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) renderSearch(searchInput.value); });
  searchInput.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (searchResults.hidden && searchInput.value.trim()) renderSearch(searchInput.value);
      moveSearch(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSearch(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const items = $$('.search-result', searchResults);
      if (items.length) runSearchItem(items[searchMark] || items[0]);
    } else if (e.key === 'Escape') {
      closeSearch();
      searchInput.blur();
    }
  });

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (e.key === '/' && !mod && !e.altKey && !isTypingTarget(e.target)) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (e.key === 'Escape' && !searchResults.hidden) {
      closeSearch();
      searchInput.blur();
    }
  });

  /* 跳转主内容（避免 #mainContent 被哈希路由当成页面） */
  const skipLink = $('#skipLink');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      try { view.focus({ preventScroll: true }); } catch (err) { view.focus(); }
      window.scrollTo(0, 0);
    });
  }

  /* 页面切到后台时暂停轮播 */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopHero();
    else if (state.section === null) startHero();
  });

  /* ---------------- 主题 ---------------- */
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  const metaTheme = $('#metaTheme');
  const THEME_COLOR = { light: '#edf2ff', dark: '#101727' };
  const MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  const SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';

  function applyTheme(t, persist) {
    const theme = t === 'dark' ? 'dark' : 'light';
    root.dataset.theme = theme;
    themeBtn.innerHTML = theme === 'dark' ? SUN : MOON;
    themeBtn.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
    themeBtn.title = theme === 'dark' ? '切换浅色模式' : '切换深色模式';
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLOR[theme]);
    if (persist !== false) { try { localStorage.setItem('ai-theme', theme); } catch (err) { /* ignore */ } }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  themeBtn.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  /* ---------------- 启动 ---------------- */
  renderNav();
  renderFooter();
  loadAnalytics();
  route();
  window.addEventListener('hashchange', route);
})();
