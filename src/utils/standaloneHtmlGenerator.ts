import {
  DEPARTMENTS,
  FOUNDATION_INFO,
  GOVERNANCE_RULES,
  LEADERSHIP_PROFILES,
  SIX_TIER_BRANCHES,
} from '../data/foundationData';
import { WELFARE_CATEGORIES } from '../data/welfareSchemesData';

export function buildStandaloneHtml(): string {
  const embeddedData = JSON.stringify({
    foundation: {
      fullName: FOUNDATION_INFO.fullName,
      shortName: FOUNDATION_INFO.shortName,
      operationalCenter: FOUNDATION_INFO.operationalCenter.address,
      contactPhone: FOUNDATION_INFO.contactPhone,
      secondaryPhone: FOUNDATION_INFO.secondaryPhone,
    },
    leadership: LEADERSHIP_PROFILES,
    branches: SIX_TIER_BRANCHES,
    departments: DEPARTMENTS,
    schemes: WELFARE_CATEGORIES,
    rules: GOVERNANCE_RULES,
  }).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0F2347" />
  <title>सत्य पुरुष आदिपुरुष आदिशक्ति मां कात्यायनी फाउंडेशन</title>
  <style>
    :root {
      --bg: #FAF8F5;
      --white: #FFFFFF;
      --navy: #0F2347;
      --navy-2: #1B3668;
      --saffron: #D96B08;
      --saffron-dark: #B85604;
      --ink: #172030;
      --muted: #526075;
      --line: #E6E0D6;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Noto Sans Devanagari", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.6;
      padding-bottom: 76px;
    }
    a { color: inherit; text-decoration: none; }
    button, input, select { font-family: inherit; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
    header {
      position: sticky; top: 0; z-index: 30;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--line);
    }
    .topbar {
      display: flex; align-items: center; justify-content: space-between;
      gap: 24px; height: 60px;
    }
    .brand { font-weight: 700; font-size: 16px; color: var(--navy); white-space: nowrap; }
    .desktop-nav { display: none; gap: 20px; align-items: center; }
    .desktop-nav button {
      background: none; border: none; font-size: 14px; font-weight: 500;
      color: var(--muted); cursor: pointer; padding: 8px 4px; white-space: nowrap;
    }
    .desktop-nav button.active { color: var(--saffron); font-weight: 700; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      min-height: 44px; padding: 10px 18px; border-radius: 12px; border: none;
      font-size: 14px; font-weight: 600; cursor: pointer; transition: 0.15s ease;
    }
    .btn-saffron { background: var(--saffron); color: #fff; }
    .btn-saffron:hover { background: var(--saffron-dark); }
    .btn-navy { background: var(--navy); color: #fff; }
    .btn-navy:hover { background: var(--navy-2); }
    .btn-outline { background: var(--bg); color: var(--navy); border: 1px solid var(--line); }
    .card {
      background: var(--white); border: 1px solid var(--line);
      border-radius: 16px; padding: 20px;
    }
    .navy-card {
      background: var(--navy); color: #fff; border-radius: 16px; padding: 24px;
    }
    .grid { display: grid; gap: 18px; }
    .grid-2 { grid-template-columns: 1fr; }
    .grid-3 { grid-template-columns: 1fr; }
    .section { display: none; padding: 24px 0; }
    .section.active { display: block; }
    h1 { font-size: 24px; color: var(--navy); line-height: 1.35; }
    h2 { font-size: 20px; color: var(--navy); line-height: 1.35; }
    h3 { font-size: 16px; color: var(--navy); line-height: 1.4; }
    .muted { color: var(--muted); font-size: 13px; }
    .saffron-label { color: var(--saffron); font-size: 12px; font-weight: 700; }
    .divider { border-top: 1px solid var(--line); padding-top: 14px; margin-top: 14px; }
    .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
    .field label { font-size: 12px; font-weight: 700; color: var(--navy); }
    .field input, .field select {
      min-height: 44px; padding: 10px 12px; border-radius: 10px;
      border: 1px solid var(--line); background: var(--bg); font-size: 14px;
    }
    .tree-item {
      border: 1px solid var(--line); border-radius: 12px; padding: 14px;
      background: var(--bg); cursor: pointer; margin-bottom: 10px;
    }
    .tree-item.selected { background: var(--navy); color: #fff; border-color: var(--navy); }
    .tree-item.selected .muted { color: #cbd5e1; }
    .receipt {
      border: 2px solid var(--navy); border-radius: 16px; overflow: hidden; background: #fff;
    }
    .receipt-head { background: var(--navy); color: #fff; padding: 18px 20px; }
    .receipt-body { padding: 20px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid var(--line); }
    th { background: var(--bg); color: var(--muted); font-size: 12px; }
    .bottom-nav {
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 40;
      background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(8px);
      border-top: 1px solid var(--line);
      display: grid; grid-template-columns: repeat(5, 1fr); height: 60px;
    }
    .bottom-nav button {
      background: none; border: none; font-size: 11px; font-weight: 600;
      color: var(--muted); display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 2px; cursor: pointer;
    }
    .bottom-nav button.active { color: var(--saffron); }
    @media (min-width: 768px) {
      body { padding-bottom: 24px; }
      .desktop-nav { display: flex; }
      .bottom-nav { display: none; }
      .grid-2 { grid-template-columns: repeat(2, 1fr); }
      .grid-3 { grid-template-columns: repeat(3, 1fr); }
      h1 { font-size: 30px; }
    }
    @media print {
      header, .bottom-nav, .no-print { display: none !important; }
      body { background: #fff; padding: 0; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container topbar">
      <a href="#home" class="brand" onclick="showTab('home'); return false;">मां कात्यायनी फाउंडेशन</a>
      <nav class="desktop-nav" aria-label="मुख्य नेविगेशन">
        <button type="button" data-tab="home" class="active" onclick="showTab('home')">होम</button>
        <button type="button" data-tab="leadership" onclick="showTab('leadership')">नेतृत्व</button>
        <button type="button" data-tab="branches" onclick="showTab('branches')">6-स्तरीय ढांचा</button>
        <button type="button" data-tab="schemes" onclick="showTab('schemes')">210 योजनाएँ</button>
        <button type="button" data-tab="departments" onclick="showTab('departments')">प्रभाग</button>
        <button type="button" data-tab="governance" onclick="showTab('governance')">नियम</button>
        <button type="button" data-tab="admin" onclick="showTab('admin')">एडमिन</button>
      </nav>
      <button type="button" class="btn btn-saffron" onclick="showTab('membership')">सदस्यता लें</button>
    </div>
  </header>

  <main class="container">
    <!-- HOME -->
    <section id="tab-home" class="section active">
      <div class="card" style="margin-bottom: 20px;">
        <p class="saffron-label">आध्यात्मिक साधना, सनातन धर्म एवं मानवीय सेवा संस्थान · 6-स्तरीय संगठन</p>
        <h1 style="margin: 8px 0 12px;">सत्य पुरुष आदिपुरुष आदिशक्ति मां कात्यायनी फाउंडेशन</h1>
        <p class="muted" style="font-size: 14px; margin-bottom: 18px;">
          <strong>मुख्य कार्यक्षेत्र:</strong> तंत्र-मंत्र-यंत्र साधना शिविर, सत्संग, पूजन सामग्री, हवन-आरती, ऊर्जा उपचार, ज्योतिष सेवा, अंक ज्योतिष सेवा, वास्तु मार्गदर्शन, योगाभ्यास एवं सनातन धर्म का प्रचार-प्रसार — साथ ही 6-स्तरीय संगठन व 210 जनकल्याणकारी योजनाएँ।
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <button type="button" class="btn btn-saffron" onclick="showTab('membership')">सदस्यता पंजीकरण करें</button>
          <button type="button" class="btn btn-navy" onclick="showTab('branches')">6-स्तरीय शाखा ढांचा</button>
          <button type="button" class="btn btn-outline" onclick="showTab('schemes')">210 जनकल्याण योजनाएँ</button>
          <button type="button" class="btn btn-outline" onclick="showTab('admin')">प्रशासन डैशबोर्ड (Admin)</button>
        </div>
        <div class="divider grid grid-2">
          <div>
            <div class="muted">कार्यक्षेत्र / अस्थायी दरबार</div>
            <strong>महमूदाबाद अवध, जिला सीतापुर — निकट लखनऊ, व संपूर्ण भारतवर्ष</strong>
          </div>
          <div>
            <div class="muted">संपर्क नंबर</div>
            <strong><a href="tel:+918576938731">8576938731</a> / <a href="tel:+919519258731">9519258731</a></strong>
          </div>
        </div>
      </div>

      <div class="navy-card">
        <p class="saffron-label" style="color: #F59E0B;">अधिकार एवं अनुशासन का केंद्रीय नियम</p>
        <p style="font-size: 14px; margin-top: 6px;">
          किसी भी स्तर की शाखा के प्रस्ताव, बाहरी संवाद या कंटेंट को लागू करने से पहले आजीवन संस्थापक विपिन परमहंस महाराज / विपिन कुमार सिंह की स्पष्ट मंज़ूरी अनिवार्य है, और सभी वित्तीय व नियुक्ति अधिकार मुख्यालय (संस्थापक) के पास सुरक्षित हैं।
        </p>
      </div>
    </section>

    <!-- LEADERSHIP -->
    <section id="tab-leadership" class="section">
      <h1 style="margin-bottom: 16px;">शीर्ष नेतृत्व (Leadership)</h1>
      <div id="leadership-list" class="grid grid-2"></div>
    </section>

    <!-- 6-TIER BRANCHES -->
    <section id="tab-branches" class="section">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;">
        <div>
          <p class="saffron-label">अंतरराष्ट्रीय से ग्राम/नगर इकाई तक</p>
          <h1>6-स्तरीय ब्रांच (शाखा) स्ट्रक्चर</h1>
        </div>
        <div style="display: flex; gap: 8px;">
          <button type="button" id="btn-tree-mode" class="btn btn-navy" onclick="setBranchMode('tree')">ट्री व्यू</button>
          <button type="button" id="btn-card-mode" class="btn btn-outline" onclick="setBranchMode('cards')">कार्ड व्यू</button>
        </div>
      </div>
      <div id="branches-container"></div>
    </section>

    <!-- 210 SCHEMES -->
    <section id="tab-schemes" class="section">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;">
        <div>
          <p class="saffron-label">10 श्रेणियाँ · प्रत्येक श्रेणी में 21 योजनाएँ</p>
          <h1>210 जनकल्याणकारी योजनाएँ एवं CSR</h1>
        </div>
        <button type="button" class="btn btn-navy" onclick="exportSchemesCsv()">Google Sheet CSV डाउनलोड (210)</button>
      </div>
      <div class="card" style="margin-bottom: 16px;">
        <div class="field" style="margin-bottom: 10px;">
          <label for="scheme-search">योजना खोजें (कोड 001–210 या नाम)</label>
          <input id="scheme-search" placeholder="योजना खोजें..." oninput="renderSchemes()" />
        </div>
        <div class="field" style="margin-bottom: 0;">
          <label for="scheme-cat">श्रेणी चुनें</label>
          <select id="scheme-cat" onchange="renderSchemes()"></select>
        </div>
      </div>
      <div id="schemes-list" class="grid grid-3"></div>
    </section>

    <!-- DEPARTMENTS -->
    <section id="tab-departments" class="section">
      <p class="saffron-label">सेवा एवं संचालन क्षेत्र</p>
      <h1 style="margin-bottom: 16px;">मुख्य प्रभाग (Departments)</h1>
      <div id="departments-list" class="grid grid-2"></div>
    </section>

    <!-- MEMBERSHIP FORM + RECEIPT -->
    <section id="tab-membership" class="section">
      <h1 style="margin-bottom: 16px;">सदस्यता पंजीकरण एवं डिजिटल रसीद</h1>
      <div class="grid grid-2">
        <form id="membership-form" class="card no-print">
          <div class="field"><label for="m-name">पूरा नाम *</label><input id="m-name" required placeholder="पूरा नाम दर्ज करें" /></div>
          <div class="field"><label for="m-mobile">मोबाइल नंबर *</label><input id="m-mobile" type="tel" required placeholder="10 अंकों का मोबाइल नंबर" /></div>
          <div class="field"><label for="m-country">देश *</label><input id="m-country" required value="भारत" /></div>
          <div class="field"><label for="m-state">राज्य *</label><input id="m-state" required value="उत्तर प्रदेश" /></div>
          <div class="field"><label for="m-district">जिला *</label><input id="m-district" required placeholder="जिला" /></div>
          <div class="field"><label for="m-tehsil">तहसील *</label><input id="m-tehsil" required placeholder="तहसील" /></div>
          <div class="field"><label for="m-village">ग्राम / वार्ड *</label><input id="m-village" required placeholder="ग्राम या नगर वार्ड" /></div>
          <div class="field"><label for="m-dept">पसंदीदा प्रभाग *</label><select id="m-dept"></select></div>
          <div class="field"><label for="m-tier">इच्छित शाखा स्तर</label><select id="m-tier"></select></div>
          <button type="submit" class="btn btn-saffron" style="width: 100%;">पंजीकरण सबमिट करें</button>
        </form>
        <div id="receipt-panel"></div>
      </div>
    </section>

    <!-- GOVERNANCE RULES -->
    <section id="tab-governance" class="section">
      <h1 style="margin-bottom: 16px;">अधिकार एवं अनुशासन नियम</h1>
      <div id="rules-list" class="card"></div>
    </section>

    <!-- ADMIN DASHBOARD (PASSWORD PROTECTED) -->
    <section id="tab-admin" class="section">
      <h1 style="margin-bottom: 16px;">प्रशासन डैशबोर्ड (Admin Dashboard)</h1>
      <div id="admin-root"></div>
    </section>
  </main>

  <nav class="bottom-nav no-print" aria-label="मोबाइल नेविगेशन">
    <button type="button" data-tab="home" class="active" onclick="showTab('home')">होम</button>
    <button type="button" data-tab="branches" onclick="showTab('branches')">शाखाएं</button>
    <button type="button" data-tab="schemes" onclick="showTab('schemes')">210 योजनाएँ</button>
    <button type="button" data-tab="membership" onclick="showTab('membership')">सदस्यता</button>
    <button type="button" data-tab="governance" onclick="showTab('governance')">नियम/एडमिन</button>
  </nav>

  <script>
    const DATA = ${embeddedData};
    const STORAGE_KEY = 'mkf_memberships_v1';
    const ADMIN_HASH_KEY = 'mkf_admin_pin_hash_v1';
    let branchMode = 'tree';
    let selectedTier = 1;
    let adminUnlocked = false;

    function hashPin(str) {
      let h = 2166136261;
      const full = 'mkf_salt_2026:' + str;
      for (let i = 0; i < full.length; i++) {
        h ^= full.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16).padStart(8, '0');
    }

    function escHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function getMembers() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
    }
    function saveMembers(list) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function showTab(tabId) {
      document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
      const target = document.getElementById('tab-' + tabId);
      if (target) target.classList.add('active');
      document.querySelectorAll('[data-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
      });
      if (tabId === 'admin') renderAdmin();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderLeadership() {
      const root = document.getElementById('leadership-list');
      root.innerHTML = DATA.leadership.map((l, idx) => \`
        <div class="\${idx === 0 ? 'navy-card' : 'card'}">
          <div class="saffron-label" style="\${idx === 0 ? 'color:#F59E0B' : ''}">\${escHtml(l.designation)}</div>
          <h2 style="margin: 4px 0 8px; \${idx === 0 ? 'color:#fff' : ''}">\${escHtml(l.name)}</h2>
          <p style="font-size:14px; opacity:0.9; margin-bottom:12px;">\${escHtml(l.authoritySummary)}</p>
          <ul style="padding-left:18px; font-size:13px;">
            \${l.responsibilities.map(r => \`<li style="margin-bottom:6px;">\${escHtml(r)}</li>\`).join('')}
          </ul>
        </div>
      \`).join('');
    }

    function setBranchMode(mode) {
      branchMode = mode;
      document.getElementById('btn-tree-mode').className = mode === 'tree' ? 'btn btn-navy' : 'btn btn-outline';
      document.getElementById('btn-card-mode').className = mode === 'cards' ? 'btn btn-navy' : 'btn btn-outline';
      renderBranches();
    }

    function selectTier(level) {
      selectedTier = level;
      renderBranches();
    }

    function renderBranches() {
      const root = document.getElementById('branches-container');
      if (branchMode === 'cards') {
        root.innerHTML = '<div class="grid grid-3">' + DATA.branches.map(t => \`
          <div class="card">
            <div class="saffron-label">स्तर 0\${t.level} · \${escHtml(t.englishTitle)}</div>
            <h3 style="margin:4px 0 6px;">\${escHtml(t.hindiTitle)}</h3>
            <p class="muted" style="margin-bottom:10px;">\${escHtml(t.scopeSummary)}</p>
            <p style="font-size:12px;">\${escHtml(t.governanceNote)}</p>
          </div>
        \`).join('') + '</div>';
      } else {
        const active = DATA.branches.find(b => b.level === selectedTier) || DATA.branches[0];
        root.innerHTML = \`
          <div class="grid grid-2">
            <div class="card">
              \${DATA.branches.map((t, i) => \`
                <div class="tree-item \${t.level === selectedTier ? 'selected' : ''}" style="margin-left:\${Math.min(i * 12, 48)}px" onclick="selectTier(\${t.level})">
                  <div class="saffron-label" style="\${t.level === selectedTier ? 'color:#F59E0B' : ''}">स्तर 0\${t.level} · \${escHtml(t.englishTitle)}</div>
                  <div style="font-weight:700; font-size:15px;">\${escHtml(t.hindiTitle)}</div>
                  <div class="muted">\${escHtml(t.scopeSummary)}</div>
                </div>
              \`).join('')}
            </div>
            <div class="card">
              <div class="saffron-label">स्तर 0\${active.level} · \${escHtml(active.englishTitle)}</div>
              <h2 style="margin:6px 0 8px;">\${escHtml(active.hindiTitle)}</h2>
              <p class="muted" style="margin-bottom:12px;">\${escHtml(active.scopeSummary)}</p>
              <p style="font-size:13px; margin-bottom:10px;"><strong>रिपोर्टिंग:</strong> \${escHtml(active.reportingTo)}</p>
              <ul style="padding-left:18px; font-size:13px; margin-bottom:14px;">
                \${active.keyResponsibilities.map(r => \`<li style="margin-bottom:6px;">\${escHtml(r)}</li>\`).join('')}
              </ul>
              <div class="divider muted">\${escHtml(active.governanceNote)}</div>
            </div>
          </div>
        \`;
      }
    }

    function renderDepartments() {
      const root = document.getElementById('departments-list');
      root.innerHTML = DATA.departments.map(d => \`
        <div class="card">
          <div class="saffron-label">\${escHtml(d.subtitle)}</div>
          <h2 style="margin:4px 0 8px;">\${escHtml(d.title)}</h2>
          <p class="muted" style="margin-bottom:12px;">\${escHtml(d.description)}</p>
          <ul style="padding-left:18px; font-size:13px;">
            \${d.highlights.map(h => \`<li style="margin-bottom:5px;">\${escHtml(h)}</li>\`).join('')}
          </ul>
        </div>
      \`).join('');
    }

    function renderRules() {
      const root = document.getElementById('rules-list');
      root.innerHTML = DATA.rules.map((r, i) => \`
        <p style="margin-bottom:12px; font-size:14px;"><strong>0\${i + 1}.</strong> \${escHtml(r)}</p>
      \`).join('') + '<div class="divider"><button type="button" class="btn btn-navy" onclick="showTab(\\'admin\\')">प्रशासन डैशबोर्ड खोलें</button></div>';
    }

    function renderReceipt(m) {
      const panel = document.getElementById('receipt-panel');
      if (!m) {
        panel.innerHTML = '<div class="card"><p class="muted">फ़ॉर्म भरकर सबमिट करने के बाद डिजिटल सदस्यता रसीद यहाँ प्रदर्शित होगी।</p></div>';
        return;
      }
      panel.innerHTML = \`
        <div class="receipt">
          <div class="receipt-head">
            <div style="font-size:11px; color:#F59E0B;">आधिकारिक डिजिटल सदस्यता रसीद</div>
            <div style="font-size:16px; font-weight:700;">\${escHtml(DATA.foundation.fullName)}</div>
          </div>
          <div class="receipt-body">
            <p style="font-size:12px; font-weight:700; color:var(--saffron); margin-bottom:10px;">रसीद क्रमांक: \${escHtml(m.id)}</p>
            <p><strong>नाम:</strong> \${escHtml(m.name)}</p>
            <p><strong>मोबाइल:</strong> \${escHtml(m.mobile)}</p>
            <p><strong>प्रभाग:</strong> \${escHtml(m.department)}</p>
            <p><strong>शाखा स्तर:</strong> \${escHtml(m.preferredTier)}</p>
            <p><strong>पता:</strong> \${escHtml(m.villageOrWard)}, \${escHtml(m.tehsil)}, \${escHtml(m.district)}, \${escHtml(m.state)}, \${escHtml(m.country)}</p>
            <p class="muted" style="margin-top:8px;">दिनांक: \${escHtml(m.createdAtFormatted)}</p>
            <div class="divider no-print">
              <button type="button" class="btn btn-navy" onclick="window.print()">प्रिंट / PDF सेव करें</button>
            </div>
          </div>
        </div>
      \`;
    }

    function exportCsv() {
      const members = getMembers();
      if (!members.length) return;
      const headers = ['Receipt ID', 'Name', 'Mobile', 'Country', 'State', 'District', 'Tehsil', 'Village/Ward', 'Department', 'Tier', 'Date'];
      const esc = v => '"' + String(v || '').replace(/"/g, '""') + '"';
      const rows = members.map(m => [m.id, m.name, m.mobile, m.country, m.state, m.district, m.tehsil, m.villageOrWard, m.department, m.preferredTier, m.createdAtFormatted].map(esc).join(','));
      const csv = '\\uFEFF' + [headers.map(esc).join(','), ...rows].join('\\r\\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'katyayani_foundation_members.csv';
      a.click();
    }

    function renderAdmin() {
      const root = document.getElementById('admin-root');
      const savedHash = localStorage.getItem(ADMIN_HASH_KEY);
      if (!adminUnlocked) {
        if (!savedHash) {
          root.innerHTML = \`
            <div class="card" style="max-width:480px;">
              <h2 style="margin-bottom:8px;">प्रशासन सुरक्षा सेटअप</h2>
              <p class="muted" style="margin-bottom:14px;">कृपया एडमिन डैशबोर्ड के लिए कम से कम 6 अक्षरों का नया पासवर्ड सेट करें।</p>
              <div id="admin-auth-err" role="alert" style="display:none; color:#991b1b; background:#fef2f2; border:1px solid #fecaca; padding:10px; border-radius:8px; font-size:12px; margin-bottom:12px;"></div>
              <form id="admin-setup-form">
                <div class="field"><label>नया पासवर्ड</label><input id="a-pw1" type="password" required /></div>
                <div class="field"><label>पासवर्ड पुष्टि</label><input id="a-pw2" type="password" required /></div>
                <button type="submit" class="btn btn-saffron">पासवर्ड सेट करें व खोलें</button>
              </form>
            </div>
          \`;
          document.getElementById('admin-setup-form').onsubmit = function(e) {
            e.preventDefault();
            const p1 = document.getElementById('a-pw1').value;
            const p2 = document.getElementById('a-pw2').value;
            const errEl = document.getElementById('admin-auth-err');
            if (p1.length < 6 || p1 !== p2) {
              errEl.textContent = 'पासवर्ड कम से कम 6 अक्षरों का व समान होना चाहिए।';
              errEl.style.display = 'block';
              return;
            }
            localStorage.setItem(ADMIN_HASH_KEY, hashPin(p1));
            adminUnlocked = true;
            renderAdmin();
          };
        } else {
          root.innerHTML = \`
            <div class="card" style="max-width:480px;">
              <h2 style="margin-bottom:8px;">पासवर्ड दर्ज करें</h2>
              <div id="admin-auth-err" role="alert" style="display:none; color:#991b1b; background:#fef2f2; border:1px solid #fecaca; padding:10px; border-radius:8px; font-size:12px; margin-bottom:12px;"></div>
              <form id="admin-login-form">
                <div class="field"><label>प्रशासन पासवर्ड</label><input id="a-login-pw" type="password" required /></div>
                <button type="submit" class="btn btn-navy">अनलॉक करें</button>
              </form>
            </div>
          \`;
          document.getElementById('admin-login-form').onsubmit = function(e) {
            e.preventDefault();
            const pw = document.getElementById('a-login-pw').value;
            const errEl = document.getElementById('admin-auth-err');
            if (hashPin(pw) !== savedHash) {
              errEl.textContent = 'अमान्य पासवर्ड। केवल अधिकृत नेतृत्व ही प्रवेश कर सकता है।';
              errEl.style.display = 'block';
              return;
            }
            adminUnlocked = true;
            renderAdmin();
          };
        }
        return;
      }

      const members = getMembers();
      root.innerHTML = \`
        <div class="card">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:16px;">
            <strong>कुल पंजीकृत सदस्य: \${members.length}</strong>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-saffron" onclick="exportCsv()">CSV एक्सपोर्ट करें</button>
              <button type="button" class="btn btn-navy" onclick="adminUnlocked=false; renderAdmin();">लॉक करें</button>
            </div>
          </div>
          <div style="overflow-x:auto;">
            <table>
              <thead><tr><th>रसीद ID</th><th>नाम</th><th>मोबाइल</th><th>जिला / राज्य</th><th>प्रभाग</th></tr></thead>
              <tbody>
                \${members.map(m => \`<tr><td>\${escHtml(m.id)}</td><td>\${escHtml(m.name)}</td><td>\${escHtml(m.mobile)}</td><td>\${escHtml(m.district)}, \${escHtml(m.state)}</td><td>\${escHtml(m.department)}</td></tr>\`).join('') || '<tr><td colspan="5">कोई पंजीकरण उपलब्ध नहीं</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      \`;
    }

    // Init selects & form
    document.getElementById('m-dept').innerHTML = DATA.departments.map(d => \`<option value="\${d.title}">\${d.title}</option>\`).join('');
    document.getElementById('m-tier').innerHTML = DATA.branches.map(b => \`<option value="\${b.hindiTitle}">स्तर 0\${b.level}: \${b.hindiTitle}</option>\`).join('');
    document.getElementById('membership-form').onsubmit = function(e) {
      e.preventDefault();
      const record = {
        id: 'MKF-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000),
        name: document.getElementById('m-name').value.trim(),
        mobile: document.getElementById('m-mobile').value.trim(),
        country: document.getElementById('m-country').value.trim(),
        state: document.getElementById('m-state').value.trim(),
        district: document.getElementById('m-district').value.trim(),
        tehsil: document.getElementById('m-tehsil').value.trim(),
        villageOrWard: document.getElementById('m-village').value.trim(),
        department: document.getElementById('m-dept').value,
        preferredTier: document.getElementById('m-tier').value,
        createdAtIso: new Date().toISOString(),
        createdAtFormatted: new Date().toLocaleString('hi-IN')
      };
      const list = getMembers();
      list.unshift(record);
      saveMembers(list);
      renderReceipt(record);
      this.reset();
      document.getElementById('m-country').value = 'भारत';
      document.getElementById('m-state').value = 'उत्तर प्रदेश';
    };

    function renderSchemes() {
      const catSelect = document.getElementById('scheme-cat');
      const searchEl = document.getElementById('scheme-search');
      const selectedCat = Number(catSelect ? catSelect.value : 0);
      const query = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const cards = [];
      DATA.schemes.forEach((cat, cIdx) => {
        if (selectedCat && cat.id !== selectedCat) return;
        cat.schemes.forEach((name, iIdx) => {
          const code = String(cIdx * 21 + iIdx + 1).padStart(3, '0');
          if (query && !code.includes(query) && !name.toLowerCase().includes(query) && !cat.title.toLowerCase().includes(query)) return;
          cards.push(\`
            <div class="card">
              <div class="saffron-label">#\${code} · \${escHtml(cat.title)}</div>
              <h3 style="margin-top:4px;">\${escHtml(name)}</h3>
            </div>
          \`);
        });
      });
      document.getElementById('schemes-list').innerHTML = cards.join('') || '<div class="card"><p class="muted">कोई योजना नहीं मिली।</p></div>';
    }

    function exportSchemesCsv() {
      const headers = ['क्रम संख्या', 'श्रेणी', 'योजना का नाम', 'बजट (अनुमानित)', 'प्रायोजक / CSR कंपनी', 'स्थिति (प्रस्तावित / सक्रिय / पूर्ण)', 'प्रभारी'];
      const esc = v => '"' + String(v || '').replace(/"/g, '""') + '"';
      const rows = [];
      DATA.schemes.forEach((cat, cIdx) => {
        cat.schemes.forEach((name, iIdx) => {
          const code = String(cIdx * 21 + iIdx + 1).padStart(3, '0');
          rows.push([code, cat.title, name, '', '', 'प्रस्तावित', ''].map(esc).join(','));
        });
      });
      const csv = '\\uFEFF' + [headers.map(esc).join(','), ...rows].join('\\r\\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'katyayani_210_schemes_google_sheet.csv';
      a.click();
    }

    document.getElementById('scheme-cat').innerHTML = '<option value="0">सभी 210 योजनाएँ (10 श्रेणियाँ)</option>' +
      DATA.schemes.map(c => \`<option value="\${c.id}">\${c.id}. \${escHtml(c.title)} (\${c.rangeLabel})</option>\`).join('');

    renderLeadership();
    renderBranches();
    renderSchemes();
    renderDepartments();
    renderRules();
    renderReceipt(getMembers()[0] || null);
  </script>
</body>
</html>`;
}
