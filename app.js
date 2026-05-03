const projects = [
  {
    id: "star",
    title: "星降る約束",
    type: "映画",
    genre: "恋愛 / SF",
    phase: "撮影中",
    start: "2024/04/01",
    release: "2025/12/19",
    producer: "山田 太郎",
    director: "鈴木 花子",
    company: "サンプル・ピクチャーズ",
    progress: 68,
    poster: "assets/project-poster.jpg",
    summary: {
      assets: "1,248",
      members: "24",
      rights: "12",
      contracts: "18",
      revenue: "¥245.7M",
      ai: "342",
      knowledge: "536",
    },
  },
  {
    id: "rail",
    title: "蒼の軌道",
    type: "アニメ",
    genre: "冒険 / 青春",
    phase: "プリプロ",
    start: "2024/09/01",
    release: "2026/04/10",
    producer: "佐藤 美咲",
    director: "高橋 一郎",
    company: "Aster Studio",
    progress: 34,
    poster: "assets/asset-keyvisual.jpg",
    summary: {
      assets: "684",
      members: "18",
      rights: "9",
      contracts: "11",
      revenue: "¥86.2M",
      ai: "187",
      knowledge: "329",
    },
  },
  {
    id: "echo",
    title: "Echo City",
    type: "ゲーム",
    genre: "XR / ミステリー",
    phase: "企画開発",
    start: "2025/01/15",
    release: "2026/11/03",
    producer: "田中 美帆",
    director: "中村 遼",
    company: "IDX Games Lab",
    progress: 22,
    poster: "assets/asset-report.jpg",
    summary: {
      assets: "412",
      members: "16",
      rights: "7",
      contracts: "5",
      revenue: "¥42.1M",
      ai: "96",
      knowledge: "204",
    },
  },
];

const navItems = [
  ["dashboard", "ダッシュボード", "layout-dashboard", ""],
  ["projects", "プロジェクト", "folder-kanban", "3"],
  ["rights", "IP・権利管理", "shield-check", "12"],
  ["assets", "素材・アセット", "folder-open", "1.2k"],
  ["ai", "AI制作支援", "sparkles", "342"],
  ["rag", "ナレッジ・RAG", "database-zap", "536"],
  ["analytics", "分析・レポート", "chart-no-axes-combined", ""],
  ["schedule", "スケジュール", "calendar-days", ""],
  ["revenue", "契約・収益管理", "circle-dollar-sign", ""],
  ["settings", "設定", "settings", ""],
];

const features = [
  {
    key: "projects",
    title: "制作統合管理",
    icon: "clapperboard",
    color: "var(--blue)",
    copy: "プロジェクト、タスク、進行、関係者コラボレーションを一元化。",
  },
  {
    key: "rights",
    title: "IP管理・権利処理",
    icon: "shield-check",
    color: "var(--green)",
    copy: "契約、権利範囲、期間、地域、クリアランスを可視化。",
  },
  {
    key: "ai",
    title: "AI制作支援",
    icon: "sparkles",
    color: "var(--orange)",
    copy: "脚本生成、コンテ生成、翻訳、キャラクター案を支援。",
  },
  {
    key: "rag",
    title: "ナレッジDB・RAG",
    icon: "database-zap",
    color: "var(--purple)",
    copy: "企画書、脚本、興行実績、レビュー、議事録を横断検索。",
  },
  {
    key: "analytics",
    title: "IP横展開支援",
    icon: "globe-2",
    color: "var(--cyan)",
    copy: "多言語、多媒体展開と収益機会を同時に管理。",
  },
];

const assets = [
  ["Scene_045.mp4", "動画・2024/05/14", "assets/asset-scene.jpg"],
  ["KeyVisual_v3.jpg", "画像・2024/05/13", "assets/asset-keyvisual.jpg"],
  ["BGM_main_theme.wav", "音声・2024/05/12", "assets/asset-report.jpg"],
  ["脚本_本編_第2稿.pdf", "文書・2024/05/10", "assets/asset-book.jpg"],
];

const tasks = [
  ["ログハン（最終）", "鈴木 花子", "企画", "2024/05/10", 100, "完了"],
  ["撮影スケジュール作成", "佐藤 健太", "準備", "2024/05/15", 80, "進行中"],
  ["キャスト最終契約", "田中 美咲", "準備", "2024/05/20", 40, "確認中"],
  ["本編カット編集 第2稿", "山田 太郎", "編集", "2024/05/18", 20, "進行中"],
  ["MA 音響編集 第1稿", "高橋 一郎", "MA", "2024/05/21", 0, "未着手"],
];

const rights = [
  ["星降る世界観設定", "自社IP", "複製・頒布", "2024/01/01 - 2034/12/31", "グローバル", "利用可能"],
  ["メインキャラクター（ユイ）", "進行IP", "映像・ゲーム化", "2024/04/01 - 2028/03/31", "日本・北米", "確認中"],
  ["主題歌 Starry Promise", "ライセンスIP", "音楽利用・翻訳", "2024/05/01 - 2026/04/30", "日本", "利用可能"],
  ["小説版 星降る約束", "共同IP", "出版・電子書籍", "2023/10/01 - 2027/09/30", "日本", "利用可能"],
  ["海外配信字幕素材", "外部素材", "配信・宣伝", "2024/07/01 - 2025/06/30", "アジア", "利用不可"],
  ["旧ポスター第1稿", "外部素材", "広告・SNS", "2024/02/01 - 2024/12/31", "日本", "利用不可"],
];

const ragDocuments = [
  ["企画書", "PDF", "8件"],
  ["脚本", "Word", "14件"],
  ["興行成績", "Sheet", "21件"],
  ["レビュー", "Text", "109件"],
  ["契約書", "PDF", "18件"],
  ["議事録", "Memo", "36件"],
];

const ragResults = [
  {
    title: "2010年代の異世界モノと星降る約束の差分",
    source: "企画書 / 類似比較",
    score: 92,
    text: "世界観の新規性、主人公の成長軸、SNS拡散しやすい設定語彙が強み。北米向けにはキャラクターの自立性を前面に出すと反応が高い。",
  },
  {
    title: "海外展開実績の比較",
    source: "興行成績 / 配信データ",
    score: 89,
    text: "英語圏と東南アジアで視聴ニーズが高く、劇場公開より配信先行の方が初期接触の効率が高い。",
  },
  {
    title: "キャラクター視聴者分析",
    source: "レビュー / SNS",
    score: 86,
    text: "ユイへの言及は共感系が多く、グッズでは文具、アパレル、イベント連動の限定商品が検討候補。",
  },
  {
    title: "類似企画の収益構成",
    source: "興行実績 / 商品化",
    score: 78,
    text: "映像単体よりも音楽配信、ノベライズ、ゲームコラボを同時に展開した作品で収益ピークが長い。",
  },
];

const notices = [
  ["重要", "新しい契約書の承認が必要です", "IPライセンス契約書（株式会社ABC）", "red"],
  ["タスク", "撮影スケジュールのタスクが更新されました", "本日 10:30", "blue"],
  ["AI", "キャラクター設定のAI提案が完了しました", "本日 9:15", "green"],
];

const schedule = [
  ["05/15", "撮影", "ロケーション撮影（東京・夜景）"],
  ["05/18", "編集", "本編カット編集 第2稿"],
  ["05/21", "MA", "音響編集 第1稿"],
  ["05/25", "試写", "関係者試写会"],
  ["05/30", "VFX", "VFXカット納品"],
];

const activities = [
  ["鈴木 花子", "監督がショットリストを更新しました", "10分前"],
  ["佐藤 健太", "素材 Scene_045.mp4 をアップロード", "35分前"],
  ["田中 美咲", "AIプロンプトを実行しました", "1時間前"],
  ["高橋 一郎", "星降る世界観設定を更新しました", "2時間前"],
];

let state = {
  module: "dashboard",
  projectId: "star",
  rightsFilter: "all",
  ragQuery: "2010年代の異世界モノのヒット傾向と自社類似企画の比較",
  fan: {
    sns: 82,
    commerce: 68,
    event: 54,
  },
  prompt:
    "ユイの感情表現のバリエーションを増やして、北米向けの予告編にも使える企画にしてください。",
};

function currentProject() {
  return projects.find((project) => project.id === state.projectId) || projects[0];
}

function icon(name, size = 18) {
  return `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`;
}

function appTemplate() {
  const project = currentProject();
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">${icon("play-square", 24)}</div>
        <div>
          <h1>AI ContentsPro <span>on IDX</span></h1>
          <div class="workspace-label">IP360 統合開発基盤</div>
        </div>
      </div>
      <nav class="nav-list" aria-label="主機能">
        ${navItems
          .map(
            ([key, label, iconName, count]) => `
              <button class="nav-button ${state.module === key ? "active" : ""}" data-nav="${key}" title="${label}">
                ${icon(iconName, 18)}
                <span class="label">${label}</span>
                ${count ? `<span class="count">${count}</span>` : ""}
              </button>
            `,
          )
          .join("")}
      </nav>
      <div class="storage-panel">
        <strong>ストレージ使用状況</strong>
        <div class="meter"><span style="width:24.5%"></span></div>
        <p>2.45 TB / 10 TB（24.5%）</p>
        <button class="outline-button">${icon("plus", 16)}容量を追加</button>
      </div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div class="crumb">
          <span>プロジェクト一覧</span>
          ${icon("chevron-right", 16)}
          <strong>${project.title}</strong>
        </div>
        <div class="top-actions">
          <label class="search-box">
            ${icon("search", 17)}
            <input id="globalSearch" type="search" placeholder="検索（プロジェクト・素材・ドキュメント）" />
          </label>
          <button class="icon-button" title="通知">${icon("bell", 18)}</button>
          <button class="ghost-button">${icon("share-2", 16)}共有</button>
          <button class="ghost-button">${icon("upload", 16)}エクスポート</button>
          <button class="primary-button">${icon("plus", 16)}新規作成</button>
          <div class="user-chip">
            <div class="avatar">山</div>
            <div><strong>山田 太郎</strong><span>プロデューサー</span></div>
          </div>
        </div>
      </header>
      <div class="tabs" role="tablist">
        ${navItems
          .slice(0, 7)
          .map(
            ([key, label]) => `<button class="tab-button ${state.module === key ? "active" : ""}" data-nav="${key}">${label}</button>`,
          )
          .join("")}
      </div>
      ${renderModule()}
    </main>
  `;
}

function renderModule() {
  if (state.module === "dashboard") return dashboardModule();
  if (state.module === "projects") return projectsModule();
  if (state.module === "rights") return rightsModule();
  if (state.module === "assets") return assetsModule();
  if (state.module === "ai") return aiModule();
  if (state.module === "rag") return ragModule();
  if (state.module === "analytics") return analyticsModule();
  if (state.module === "schedule") return scheduleModule();
  if (state.module === "revenue") return revenueModule();
  return settingsModule();
}

function dashboardModule() {
  return `
    <div class="content-grid">
      <section class="dashboard-grid">
        ${projectSummary()}
        ${featurePanel()}
        <div class="two-col">
          ${assetsPanel()}
          ${rightsSnapshot()}
        </div>
        <div class="two-col">
          ${taskPanel()}
          ${assistantPanel()}
        </div>
      </section>
      ${sideRail()}
    </div>
  `;
}

function projectSummary() {
  const project = currentProject();
  const metrics = [
    ["タスク進捗", `${project.progress}%`, "blue"],
    ["素材・アセット", project.summary.assets, "green"],
    ["関連メンバー", `${project.summary.members}人`, "purple"],
    ["関連IP", `${project.summary.rights}件`, "orange"],
    ["契約・権利", `${project.summary.contracts}件`, "blue"],
    ["収益予測（累計）", project.summary.revenue, "orange"],
    ["AI生成コンテンツ", `${project.summary.ai}件`, "green"],
    ["ナレッジ数", `${project.summary.knowledge}件`, "purple"],
  ];

  return `
    <div class="project-summary">
      <section class="panel panel-pad">
        <div class="project-card">
          <div class="poster"><img src="${project.poster}" alt="${project.title}のキービジュアル" /></div>
          <div>
            <div class="project-title-row">
              <h2>${project.title}（${project.type}）</h2>
              <span class="status-pill">${project.phase}</span>
            </div>
            <dl class="project-meta">
              <div><dt>プロジェクトID</dt><dd>PRJ-2024-${project.id === "star" ? "0001" : project.id === "rail" ? "0002" : "0003"}</dd></div>
              <div><dt>ジャンル</dt><dd>${project.genre}</dd></div>
              <div><dt>開始日</dt><dd>${project.start}</dd></div>
              <div><dt>公開予定日</dt><dd>${project.release}</dd></div>
              <div><dt>プロデューサー</dt><dd>${project.producer}</dd></div>
              <div><dt>制作会社</dt><dd>${project.company}</dd></div>
            </dl>
            <label for="projectSelect" class="workspace-label">プロジェクト切替</label>
            <select id="projectSelect" class="ghost-button" aria-label="プロジェクト切替">
              ${projects.map((item) => `<option value="${item.id}" ${item.id === project.id ? "selected" : ""}>${item.title}</option>`).join("")}
            </select>
            <div class="progress-row">
              <div class="progress-label"><span>全体進捗</span><strong>${project.progress}%</strong></div>
              <div class="progress"><span style="width:${project.progress}%"></span></div>
            </div>
          </div>
        </div>
      </section>
      <section class="panel panel-pad">
        <div class="panel-head">
          <div><h2>クイックサマリー</h2><p>制作、権利、収益、AI活用の現在値</p></div>
        </div>
        <div class="summary-cards">
          ${metrics
            .map(
              ([label, value, color]) => `
                <div class="metric-card ${color}">
                  <span>${label}</span>
                  <strong>${value}</strong>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function featurePanel() {
  return `
    <section class="panel panel-pad">
      <div class="panel-head">
        <div><h2>5つの統合機能</h2><p>制作から展開までを一気通貫で管理</p></div>
        <button class="mini-button" data-nav="projects">${icon("panel-top-open", 15)}全体を開く</button>
      </div>
      <div class="feature-grid">
        ${features
          .map(
            (feature) => `
              <button class="feature-tile" data-nav="${feature.key}">
                <div class="feature-icon" style="background:${feature.color}">${icon(feature.icon, 20)}</div>
                <h3>${feature.title}</h3>
                <p>${feature.copy}</p>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function assetsPanel() {
  return `
    <section class="panel panel-pad">
      <div class="panel-head">
        <div><h3>最近の素材・アセット</h3><p>映像、画像、音声、文書の横断管理</p></div>
        <button class="mini-button" data-nav="assets">すべて見る</button>
      </div>
      <div class="asset-strip">
        ${assets
          .map(
            ([name, meta, src]) => `
              <div class="asset-card">
                <img src="${src}" alt="${name}" />
                <div><strong>${name}</strong><span>${meta}</span></div>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function rightsSnapshot() {
  return `
    <section class="panel panel-pad">
      <div class="panel-head">
        <div><h3>IP・権利状況</h3><p>契約範囲と利用可否</p></div>
        <button class="mini-button" data-nav="rights">権利を確認</button>
      </div>
      <div class="two-col">
        <div class="donut"><strong>12件</strong></div>
        <div class="legend">
          <div class="legend-item"><span class="legend-dot" style="background:var(--blue)"></span><span>自社IP</span><strong>5件</strong></div>
          <div class="legend-item"><span class="legend-dot" style="background:var(--green)"></span><span>共同IP</span><strong>3件</strong></div>
          <div class="legend-item"><span class="legend-dot" style="background:var(--orange)"></span><span>ライセンスIP</span><strong>2件</strong></div>
          <div class="legend-item"><span class="legend-dot" style="background:#b8c2d2"></span><span>契約中</span><strong>2件</strong></div>
        </div>
      </div>
    </section>
  `;
}

function taskPanel() {
  return `
    <section class="panel panel-pad">
      <div class="panel-head">
        <div><h3>タスク一覧</h3><p>フェーズ、担当、期限、進捗</p></div>
        <button class="mini-button" data-nav="schedule">${icon("calendar-plus", 15)}予定へ</button>
      </div>
      <div class="table-scroll">
        <table class="task-table">
          <thead>
            <tr><th>タスク名</th><th>担当者</th><th>フェーズ</th><th>期限</th><th>進捗</th><th>ステータス</th></tr>
          </thead>
          <tbody>
            ${tasks
              .map(
                ([name, owner, phase, date, progress, status]) => `
                  <tr>
                    <td>${name}</td><td>${owner}</td><td>${phase}</td><td>${date}</td>
                    <td><div class="mini-progress"><span style="width:${progress}%"></span></div></td>
                    <td><span class="${status === "完了" ? "status-ok" : status === "未着手" ? "status-mid" : "status-mid"}">${status}</span></td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function assistantPanel() {
  return `
    <section class="panel panel-pad">
      <div class="panel-head">
        <div><h3>AI制作支援</h3><p>キャラクター設定と商品企画の提案</p></div>
        <button class="mini-button" data-nav="ai">${icon("sparkles", 15)}支援画面</button>
      </div>
      ${aiComposer()}
    </section>
  `;
}

function sideRail() {
  return `
    <aside class="side-rail">
      <section class="panel panel-pad">
        <div class="panel-head"><h3>お知らせ</h3><button class="mini-button">すべて見る</button></div>
        <div class="notice-list">
          ${notices
            .map(
              ([label, title, sub, color]) => `
                <div class="notice-item">
                  <span class="badge ${color}">${label}</span>
                  <div class="notice-copy"><strong>${title}</strong><span>${sub}</span></div>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="panel panel-pad">
        <div class="panel-head"><h3>スケジュール</h3><button class="mini-button" data-nav="schedule">カレンダー</button></div>
        <div class="schedule-list">
          ${schedule
            .map(
              ([date, title, sub]) => `
                <div class="schedule-item">
                  <div class="timeline-date">${date}</div>
                  <div class="schedule-copy"><strong>${title}</strong><span>${sub}</span></div>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="panel panel-pad">
        <div class="panel-head"><h3>メンバーアクティビティ</h3><button class="mini-button">すべて見る</button></div>
        <div class="activity-list">
          ${activities
            .map(
              ([name, action, time]) => `
                <div class="activity-item">
                  <div class="avatar">${name.slice(0, 1)}</div>
                  <div class="activity-copy"><strong>${name}</strong><span>${action}・${time}</span></div>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>
    </aside>
  `;
}

function projectsModule() {
  return `
    <section class="panel panel-pad module-grid">
      <div class="panel-head">
        <div><h2>プロジェクト管理</h2><p>制作会社、スタジオ、出版社がまたがる共通基盤</p></div>
        <div class="toolbar">
          <button class="ghost-button">${icon("filter", 16)}フィルター</button>
          <button class="primary-button">${icon("plus", 16)}プロジェクト追加</button>
        </div>
      </div>
      <div class="table-scroll">
        <table class="project-table">
          <thead>
            <tr><th>プロジェクト</th><th>種別</th><th>フェーズ</th><th>プロデューサー</th><th>公開予定</th><th>進捗</th><th>AI提案</th></tr>
          </thead>
          <tbody>
            ${projects
              .map(
                (project) => `
                  <tr>
                    <td><strong>${project.title}</strong></td>
                    <td>${project.type}</td>
                    <td>${project.phase}</td>
                    <td>${project.producer}</td>
                    <td>${project.release}</td>
                    <td><div class="mini-progress"><span style="width:${project.progress}%"></span></div></td>
                    <td>${project.summary.ai}件</td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      ${featurePanel()}
    </section>
  `;
}

function rightsModule() {
  const filterMap = {
    all: () => true,
    ok: (item) => item[5] === "利用可能",
    pending: (item) => item[5] === "確認中",
    blocked: (item) => item[5] === "利用不可",
  };
  const filtered = rights.filter(filterMap[state.rightsFilter]);

  return `
    <div class="rights-layout">
      <section class="panel panel-pad module-grid">
        <div class="panel-head">
          <div><h2>著作権・契約書管理モジュール</h2><p>ライセンス範囲、期間、地域、利用可否</p></div>
          <div class="toolbar">
            <div class="segmented" role="tablist">
              ${[
                ["all", "すべて"],
                ["ok", "利用可能"],
                ["pending", "確認中"],
                ["blocked", "利用不可"],
              ]
                .map(
                  ([key, label]) => `<button class="segment ${state.rightsFilter === key ? "active" : ""}" data-rights-filter="${key}">${label}</button>`,
                )
                .join("")}
            </div>
            <button class="primary-button">${icon("file-check-2", 16)}許諾判定</button>
          </div>
        </div>
        <div class="table-scroll">
          <table class="rights-table">
            <thead>
              <tr><th>IP</th><th>種別</th><th>ライセンス範囲</th><th>期間</th><th>地域</th><th>ステータス</th></tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  ([ip, type, scope, term, region, status]) => `
                    <tr>
                      <td><strong>${ip}</strong></td>
                      <td>${type}</td>
                      <td>${scope}</td>
                      <td>${term}</td>
                      <td>${region}</td>
                      <td><span class="${status === "利用可能" ? "status-ok" : status === "利用不可" ? "status-ng" : "status-mid"}">${status}</span></td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <aside class="panel panel-pad">
        <div class="panel-head"><h3>権利クリアランス</h3></div>
        <div class="rights-card">
          <div class="donut"><strong>${rights.length}</strong></div>
          <div class="legend">
            <div class="legend-item"><span class="legend-dot" style="background:var(--green)"></span><span>利用可能</span><strong>${rights.filter((item) => item[5] === "利用可能").length}件</strong></div>
            <div class="legend-item"><span class="legend-dot" style="background:var(--orange)"></span><span>確認中</span><strong>${rights.filter((item) => item[5] === "確認中").length}件</strong></div>
            <div class="legend-item"><span class="legend-dot" style="background:var(--red)"></span><span>利用不可</span><strong>${rights.filter((item) => item[5] === "利用不可").length}件</strong></div>
          </div>
          <button class="ghost-button">${icon("download", 16)}権利台帳を出力</button>
        </div>
      </aside>
    </div>
  `;
}

function assetsModule() {
  return `
    <section class="panel panel-pad module-grid">
      <div class="panel-head">
        <div><h2>素材・アセット管理</h2><p>映像、音声、画像、3D、文書メタデータ</p></div>
        <div class="toolbar">
          <button class="ghost-button">${icon("tags", 16)}メタデータ付与</button>
          <button class="primary-button">${icon("upload-cloud", 16)}アップロード</button>
        </div>
      </div>
      <div class="asset-strip">
        ${assets
          .concat([
            ["Poster_design_v2.psd", "画像・2024/05/11", "assets/project-poster.jpg"],
            ["Market_report.xlsx", "表計算・2024/05/09", "assets/asset-report.jpg"],
            ["Storyboard_01.pdf", "文書・2024/05/08", "assets/asset-book.jpg"],
            ["SNS_cut_15s.mp4", "動画・2024/05/07", "assets/asset-scene.jpg"],
          ])
          .map(
            ([name, meta, src]) => `
              <div class="asset-card">
                <img src="${src}" alt="${name}" />
                <div><strong>${name}</strong><span>${meta}</span></div>
              </div>
            `,
          )
          .join("")}
      </div>
      <div class="roadmap">
        <div class="roadmap-stage"><strong>自動タグ付け ${icon("wand-sparkles", 16)}</strong><p>シーン、キャラクター、音声、契約関連タグを素材から抽出。</p></div>
        <div class="roadmap-stage"><strong>バージョン管理 ${icon("history", 16)}</strong><p>脚本、編集、音楽、ポスターの差分と承認履歴を保存。</p></div>
        <div class="roadmap-stage"><strong>権利紐付け ${icon("link-2", 16)}</strong><p>素材単位で契約範囲、利用地域、公開期限を接続。</p></div>
        <div class="roadmap-stage"><strong>IDX連携 ${icon("cloud", 16)}</strong><p>ブロックチェーン証明とトレーサビリティを確保。</p></div>
      </div>
    </section>
  `;
}

function aiModule() {
  return `
    <div class="analytics-layout">
      <section class="panel panel-pad module-grid">
        <div class="panel-head">
          <div><h2>AI制作支援</h2><p>脚本、コンテ、翻訳、商品企画、キャラクター生成</p></div>
          <button class="primary-button">${icon("sparkles", 16)}生成キューへ送信</button>
        </div>
        ${aiComposer()}
        <div class="roadmap">
          <div class="roadmap-stage"><strong>脚本 ${icon("pen-line", 16)}</strong><p>類似作品、過去レビュー、ターゲット別反応を参照して台詞案を作成。</p></div>
          <div class="roadmap-stage"><strong>絵コンテ ${icon("image", 16)}</strong><p>シーン意図と画角を素材台帳に接続し、制作タスクに反映。</p></div>
          <div class="roadmap-stage"><strong>翻訳 ${icon("languages", 16)}</strong><p>北米、東南アジア、欧州向けの表現差分を管理。</p></div>
          <div class="roadmap-stage"><strong>商品企画 ${icon("shirt", 16)}</strong><p>ファン層、EC、イベント参加データから展開案を生成。</p></div>
        </div>
      </section>
      ${analyticsIdeasPanel()}
    </div>
  `;
}

function aiComposer() {
  return `
    <div class="assistant-box">
      <textarea id="promptInput" class="assistant-input" aria-label="AIプロンプト">${state.prompt}</textarea>
      <div class="toolbar">
        <button id="generateProposal" class="primary-button">${icon("send", 16)}提案生成</button>
        <button class="ghost-button">${icon("paperclip", 16)}資料を添付</button>
        <button class="ghost-button">${icon("shield-check", 16)}権利条件を反映</button>
      </div>
      <div id="proposalList" class="proposal-list">
        ${proposalCards()}
      </div>
    </div>
  `;
}

function proposalCards() {
  const project = currentProject();
  const seed = state.prompt.length + project.progress;
  const urgency = seed % 2 === 0 ? "予告編先行" : "SNS連動";
  return [
    [`${project.title} - キャラクター深掘り`, `ユイの選択理由を短い台詞で補強し、${urgency}で切り出せる15秒素材を3案生成。`],
    ["北米向け表現差分", "恋愛要素よりも自己決定、未来都市、約束の代償を前面にしたログラインへ変換。"],
    ["商品化トリガー", "星空、手紙、約束のキーアイテムを軸に、イベント限定グッズと音楽配信を同時展開。"],
  ]
    .map(
      ([title, text]) => `
        <div class="proposal-card">
          <strong>${title}</strong>
          <p>${text}</p>
        </div>
      `,
    )
    .join("");
}

function ragModule() {
  const query = state.ragQuery.trim().toLowerCase();
  const filtered = ragResults.filter((item) =>
    `${item.title} ${item.source} ${item.text}`.toLowerCase().includes(query.slice(0, 8)) || query.length < 3,
  );
  const results = filtered.length ? filtered : ragResults;

  return `
    <div class="rag-layout">
      <section class="panel panel-pad module-grid">
        <div class="panel-head">
          <div><h2>ナレッジDB × RAG検索</h2><p>過去作品、企画書、興行成績、レビュー、契約を横断</p></div>
        </div>
        <label class="rag-search">
          ${icon("search", 20)}
          <input id="ragQuery" type="search" value="${escapeHtml(state.ragQuery)}" />
          <button class="primary-button">${icon("database-zap", 16)}検索</button>
        </label>
        <div class="result-list">
          ${results
            .map(
              (result) => `
                <article class="result-card">
                  <div class="result-head">
                    <div><h3>${result.title}</h3><span class="tag">${result.source}</span></div>
                    <span class="score">類似度 ${result.score}</span>
                  </div>
                  <p>${result.text}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <aside class="panel panel-pad module-grid">
        <div class="panel-head"><h3>格納ドキュメント</h3></div>
        <div class="document-stack">
          ${ragDocuments
            .map(
              ([name, type, count]) => `
                <div class="doc-tile">
                  <strong>${name}</strong>
                  <span>${type}・${count}</span>
                </div>
              `,
            )
            .join("")}
        </div>
        <div class="proposal-card">
          <strong>RAG要約</strong>
          <p>類似作品では世界観の説明量が少ないほどSNSでの二次解釈が伸びています。初期公開では設定資料と短尺動画を同時に出す設計が有効です。</p>
        </div>
      </aside>
    </div>
  `;
}

function analyticsModule() {
  return `
    <div class="analytics-layout">
      <section class="panel panel-pad module-grid">
        <div class="panel-head">
          <div><h2>ファンデータ解析 × 商品企画AI</h2><p>SNS、EC、イベント参加ログを統合</p></div>
          <button class="primary-button">${icon("wand-sparkles", 16)}企画案を更新</button>
        </div>
        <div class="slider-set">
          ${[
            ["sns", "SNS熱量"],
            ["commerce", "EC購買"],
            ["event", "イベント参加"],
          ]
            .map(
              ([key, label]) => `
                <label class="slider-row">
                  <span>${label}</span>
                  <input data-fan="${key}" type="range" min="0" max="100" value="${state.fan[key]}" />
                  <strong>${state.fan[key]}</strong>
                </label>
              `,
            )
            .join("")}
        </div>
        <div class="bar-chart">
          ${[
            ["マンガ", 86],
            ["アニメ", 74],
            ["ゲーム", 68],
            ["音楽", 59],
            ["実写", 43],
          ]
            .map(
              ([label, value]) => `
                <div class="bar-row"><span>${label}</span><div class="bar"><span style="width:${value}%"></span></div><strong>${value}</strong></div>
              `,
            )
            .join("")}
        </div>
        ${roadmapPanel()}
      </section>
      ${analyticsIdeasPanel()}
    </div>
  `;
}

function analyticsIdeasPanel() {
  const heat = Math.round((state.fan.sns + state.fan.commerce + state.fan.event) / 3);
  const ideas = [
    ["新作ゲームの企画アイデア", `${heat >= 70 ? "高反応層向けに" : "テスト層を限定し"}、選択型ストーリーと星空探索を組み合わせた短編ゲーム。`, "gamepad-2", "var(--blue)"],
    ["ファン層別グッズ展開案", "夜空モチーフの文具、限定チケット、主題歌DL特典をセット化。", "shirt", "var(--orange)"],
    ["世界観に沿ったスピンオフ案", "ユイの過去を描く全6話のショートアニメを配信プラットフォームへ展開。", "book-open", "var(--green)"],
  ];
  return `
    <aside class="panel panel-pad">
      <div class="panel-head"><h3>商品企画AI</h3><span class="tag">熱量 ${heat}</span></div>
      <div class="idea-stack">
        ${ideas
          .map(
            ([title, text, iconName, color]) => `
              <div class="idea-card">
                <div class="feature-icon" style="background:${color}">${icon(iconName, 18)}</div>
                <div><strong>${title}</strong><span>${text}</span></div>
              </div>
            `,
          )
          .join("")}
      </div>
    </aside>
  `;
}

function roadmapPanel() {
  return `
    <section class="module-grid">
      <div class="panel-head">
        <div><h3>同時多角展開ロードマップ</h3><p>リレー方式から同時展開へ</p></div>
      </div>
      <div class="roadmap">
        <div class="roadmap-stage"><strong>マンガ <span class="tag">進行中</span></strong><p>世界観とキャラクターを初期ファンコミュニティへ展開。</p></div>
        <div class="roadmap-stage"><strong>アニメ <span class="tag">企画</span></strong><p>配信向けの短尺エピソードと主題歌を連動。</p></div>
        <div class="roadmap-stage"><strong>ゲーム <span class="tag">評価</span></strong><p>選択型ストーリーとXRイベントを検証。</p></div>
        <div class="roadmap-stage"><strong>実写 <span class="tag">準備</span></strong><p>海外販売資料とキャスト契約条件を整理。</p></div>
      </div>
    </section>
  `;
}

function scheduleModule() {
  return `
    <div class="content-grid">
      <section class="panel panel-pad module-grid">
        <div class="panel-head">
          <div><h2>スケジュール</h2><p>制作タスク、契約期限、公開マイルストーン</p></div>
          <button class="primary-button">${icon("calendar-plus", 16)}予定追加</button>
        </div>
        ${taskPanel()}
        ${roadmapPanel()}
      </section>
      ${sideRail()}
    </div>
  `;
}

function revenueModule() {
  return `
    <section class="panel panel-pad module-grid">
      <div class="panel-head">
        <div><h2>契約・収益管理</h2><p>SaaS提供、従量課金、利用拡大データ循環</p></div>
        <button class="primary-button">${icon("file-spreadsheet", 16)}収益レポート</button>
      </div>
      <div class="revenue-grid">
        <div class="revenue-card"><span>収益予測</span><strong>¥245.6M</strong><span>前年比 +18.4%</span></div>
        <div class="revenue-card"><span>海外売上比率</span><strong>32%</strong><span>戦略KPI 上昇中</span></div>
        <div class="revenue-card"><span>展開IP数</span><strong>2.1倍</strong><span>多角展開ポートフォリオ</span></div>
      </div>
      <div class="bar-chart">
        ${[
          ["国内配信", 72],
          ["海外配信", 58],
          ["音楽", 46],
          ["グッズ", 64],
          ["ゲーム化", 37],
        ]
          .map(
            ([label, value]) => `<div class="bar-row"><span>${label}</span><div class="bar"><span style="width:${value}%"></span></div><strong>${value}%</strong></div>`,
          )
          .join("")}
      </div>
    </section>
  `;
}

function settingsModule() {
  return `
    <section class="panel panel-pad module-grid">
      <div class="panel-head">
        <div><h2>設定</h2><p>IDX連携、権限、ワークスペース、監査ログ</p></div>
        <button class="primary-button">${icon("save", 16)}保存</button>
      </div>
      <div class="roadmap">
        <div class="roadmap-stage"><strong>IDX連携 ${icon("link", 16)}</strong><p>権利証明、改ざん検知、トレーサビリティを有効化。</p></div>
        <div class="roadmap-stage"><strong>権限 ${icon("users", 16)}</strong><p>制作会社、ライツホルダー、マーケティング別に閲覧範囲を設定。</p></div>
        <div class="roadmap-stage"><strong>AIポリシー ${icon("shield", 16)}</strong><p>添付資料、生成結果、利用条件をプロジェクト単位で制御。</p></div>
        <div class="roadmap-stage"><strong>監査ログ ${icon("list-checks", 16)}</strong><p>契約承認、素材更新、AI生成、エクスポート履歴を保存。</p></div>
      </div>
    </section>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  document.getElementById("app").innerHTML = appTemplate();
  wireEvents();
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function wireEvents() {
  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      state.module = button.dataset.nav;
      render();
    });
  });

  const projectSelect = document.getElementById("projectSelect");
  if (projectSelect) {
    projectSelect.addEventListener("change", (event) => {
      state.projectId = event.target.value;
      render();
    });
  }

  document.querySelectorAll("[data-rights-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rightsFilter = button.dataset.rightsFilter;
      render();
    });
  });

  document.querySelectorAll("[data-fan]").forEach((input) => {
    input.addEventListener("input", (event) => {
      state.fan[event.target.dataset.fan] = Number(event.target.value);
      render();
    });
  });

  const ragQuery = document.getElementById("ragQuery");
  if (ragQuery) {
    ragQuery.addEventListener("input", (event) => {
      state.ragQuery = event.target.value;
      render();
      const nextInput = document.getElementById("ragQuery");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
  }

  const promptInput = document.getElementById("promptInput");
  const generateProposal = document.getElementById("generateProposal");
  if (promptInput) {
    promptInput.addEventListener("input", (event) => {
      state.prompt = event.target.value;
    });
  }
  if (generateProposal) {
    generateProposal.addEventListener("click", () => {
      state.prompt = (document.getElementById("promptInput")?.value || state.prompt).trim();
      const list = document.getElementById("proposalList");
      if (list) {
        list.innerHTML = proposalCards();
      }
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  }
}

render();
