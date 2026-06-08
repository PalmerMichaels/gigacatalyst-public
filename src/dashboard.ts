export function renderDashboard(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Adaptive UI Lab</title>
    <style>
      :root {
        color-scheme: dark;
        --bg: #09111f;
        --panel: rgba(16, 24, 40, 0.78);
        --panel-strong: rgba(19, 31, 53, 0.94);
        --line: rgba(148, 163, 184, 0.22);
        --text: #e5edf8;
        --muted: #94a3b8;
        --cyan: #67e8f9;
        --green: #86efac;
        --rose: #fda4af;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        color: var(--text);
        background:
          radial-gradient(circle at 15% 10%, rgba(103, 232, 249, 0.18), transparent 28rem),
          radial-gradient(circle at 90% 15%, rgba(251, 113, 133, 0.18), transparent 24rem),
          linear-gradient(145deg, #06101c 0%, #0f172a 52%, #111827 100%);
      }

      button, input, textarea {
        font: inherit;
      }

      .shell {
        width: min(1240px, calc(100% - 32px));
        margin: 0 auto;
        padding: 28px 0 44px;
      }

      .hero {
        display: grid;
        grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.6fr);
        gap: 18px;
        align-items: stretch;
        margin-bottom: 18px;
      }

      .card {
        border: 1px solid var(--line);
        border-radius: 24px;
        background: var(--panel);
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.22);
        backdrop-filter: blur(18px);
      }

      .intro {
        padding: 28px;
        position: relative;
        overflow: hidden;
      }

      .intro::after {
        content: "";
        position: absolute;
        inset: auto -80px -120px auto;
        width: 260px;
        height: 260px;
        border-radius: 999px;
        background: linear-gradient(135deg, rgba(103, 232, 249, 0.22), rgba(167, 139, 250, 0.16));
      }

      .eyebrow {
        margin: 0 0 14px;
        color: var(--cyan);
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      h1, h2, h3, p {
        margin-top: 0;
      }

      h1 {
        max-width: 860px;
        margin-bottom: 14px;
        font-size: clamp(2.35rem, 6vw, 5.8rem);
        line-height: 0.9;
        letter-spacing: -0.07em;
      }

      .lede {
        max-width: 760px;
        margin-bottom: 0;
        color: #cbd5e1;
        font-size: clamp(1rem, 1.8vw, 1.18rem);
        line-height: 1.7;
      }

      .disclaimer {
        padding: 22px;
        background: linear-gradient(180deg, rgba(253, 164, 175, 0.12), rgba(16, 24, 40, 0.78));
      }

      .disclaimer strong {
        color: #fecdd3;
      }

      .metrics {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        margin-bottom: 18px;
      }

      .metric {
        padding: 18px;
      }

      .metric span {
        display: block;
        color: var(--muted);
        font-size: 0.84rem;
      }

      .metric strong {
        display: block;
        margin-top: 8px;
        font-size: 2rem;
        letter-spacing: -0.04em;
      }

      .grid {
        display: grid;
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr);
        gap: 18px;
      }

      .section {
        padding: 22px;
      }

      .section h2 {
        margin-bottom: 14px;
        font-size: 1.1rem;
      }

      .segment-list, .flag-list, .packet-list {
        display: grid;
        gap: 12px;
      }

      .segment, .flag, .packet, .recommendation {
        padding: 16px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: rgba(2, 6, 23, 0.32);
      }

      .segment-top, .rec-top {
        display: flex;
        gap: 10px;
        justify-content: space-between;
        align-items: flex-start;
      }

      .pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 9px;
        border: 1px solid var(--line);
        border-radius: 999px;
        color: #dbeafe;
        background: rgba(15, 23, 42, 0.8);
        font-size: 0.78rem;
        white-space: nowrap;
      }

      .muted {
        color: var(--muted);
      }

      .recommendations {
        display: grid;
        gap: 12px;
      }

      .recommendation {
        border-left: 4px solid var(--accent, var(--cyan));
      }

      .reasons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 12px 0;
      }

      .reason {
        padding: 7px 9px;
        border-radius: 999px;
        color: #dbeafe;
        background: rgba(30, 41, 59, 0.74);
        font-size: 0.78rem;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }

      .button {
        border: 0;
        border-radius: 999px;
        padding: 9px 12px;
        color: #04111f;
        background: var(--cyan);
        cursor: pointer;
        font-weight: 800;
      }

      .button.secondary {
        color: var(--text);
        background: rgba(148, 163, 184, 0.18);
        border: 1px solid var(--line);
      }

      pre {
        max-height: 240px;
        overflow: auto;
        margin: 10px 0 0;
        padding: 12px;
        border-radius: 14px;
        color: #d1fae5;
        background: rgba(2, 6, 23, 0.76);
        font-size: 0.8rem;
      }

      .status {
        min-height: 24px;
        color: var(--green);
      }

      @media (max-width: 920px) {
        .hero, .grid, .metrics {
          grid-template-columns: 1fr;
        }

        h1 {
          letter-spacing: -0.055em;
        }
      }

      @media (max-width: 560px) {
        .shell {
          width: min(100% - 22px, 1240px);
          padding-top: 14px;
        }

        .intro, .section, .disclaimer {
          padding: 18px;
          border-radius: 20px;
        }

        .segment-top, .rec-top {
          display: grid;
        }
      }
    </style>
  </head>
  <body>
    <main class="shell">
      <section class="hero">
        <div class="card intro">
          <p class="eyebrow">Clean-room public demo</p>
          <h1>Adaptive UI Lab</h1>
          <p class="lede">A local TypeScript workbench that recommends software configurations for synthetic users using feature flags, feedback, and mocked analytics signals.</p>
        </div>
        <aside class="card disclaimer">
          <p><strong>Disclaimer:</strong> this is original demo software with synthetic data and local mock integrations only. It is not a production personalization engine, regulated workflow, security product, or access-control mechanism.</p>
          <p class="muted">No proprietary assets, private data, credentials, or external services are used.</p>
        </aside>
      </section>

      <section class="metrics" id="metrics"></section>

      <section class="grid">
        <div class="left-column">
          <section class="card section">
            <h2>Segment Signals</h2>
            <div class="segment-list" id="segments"></div>
          </section>

          <section class="card section" style="margin-top: 18px;">
            <h2>Feature Flags</h2>
            <div class="flag-list" id="flags"></div>
          </section>
        </div>

        <div class="right-column">
          <section class="card section">
            <div class="segment-top">
              <h2>Recommended Variants</h2>
              <span class="pill" id="generated"></span>
            </div>
            <p class="status" id="status"></p>
            <div class="recommendations" id="recommendations"></div>
          </section>

          <section class="card section" style="margin-top: 18px;">
            <h2>Mock Integration Payloads</h2>
            <div class="packet-list" id="packets"></div>
          </section>
        </div>
      </section>
    </main>

    <script>
      const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
      const confidenceClass = (confidence) => confidence === "High" ? "#86efac" : confidence === "Medium" ? "#fde68a" : "#fda4af";

      async function loadState() {
        const response = await fetch('/api/state');
        if (!response.ok) {
          throw new Error('Could not load demo state.');
        }
        return response.json();
      }

      function renderMetrics(state) {
        const highConfidence = state.recommendations.filter((item) => item.confidence === 'High').length;
        document.getElementById('metrics').innerHTML = [
          ['Synthetic users', state.users.length],
          ['Feature flags', state.featureFlags.length],
          ['Recommendations', state.recommendations.length],
          ['High confidence', highConfidence]
        ].map(([label, value]) => '<article class="card metric"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></article>').join('');
      }

      function renderSegments(state) {
        document.getElementById('segments').innerHTML = state.segments.map((segment) =>
          '<article class="segment">' +
          '<div class="segment-top"><strong>' + esc(segment.segment) + '</strong><span class="pill">' + esc(segment.userCount) + ' users</span></div>' +
          '<p class="muted">Avg activation ' + esc(segment.averageActivation) + ' &middot; churn risk ' + esc(segment.averageChurnRisk) + '</p>' +
          '<p>Most recommended: <strong>' + esc(segment.mostRecommendedVariant) + '</strong></p>' +
          '<p class="muted">High-confidence recommendations: ' + esc(segment.highConfidenceRecommendations) + '</p>' +
          '</article>'
        ).join('');
      }

      function renderFlags(state) {
        document.getElementById('flags').innerHTML = state.featureFlags.map((flag) =>
          '<article class="flag">' +
          '<strong>' + esc(flag.name) + '</strong>' +
          '<p class="muted">' + esc(flag.description) + '</p>' +
          '<div class="reasons">' + flag.variants.map((variant) => '<span class="reason">' + esc(variant.label) + '</span>').join('') + '</div>' +
          '</article>'
        ).join('');
      }

      function renderRecommendations(state) {
        const ordered = [...state.recommendations].sort((left, right) => right.score - left.score).slice(0, 10);
        document.getElementById('recommendations').innerHTML = ordered.map((item) =>
          '<article class="recommendation" style="--accent: ' + esc(item.accent) + ';">' +
          '<div class="rec-top"><div><strong>' + esc(item.userName) + '</strong>' +
          '<p class="muted">' + esc(item.segment) + ' &middot; ' + esc(item.flagName) + '</p></div>' +
          '<span class="pill" style="border-color: ' + confidenceClass(item.confidence) + '; color: ' + confidenceClass(item.confidence) + ';">' + esc(item.confidence) + ' &middot; ' + esc(item.score) + '</span></div>' +
          '<h3>' + esc(item.variantLabel) + '</h3>' +
          '<div class="reasons">' + item.reasons.map((reason) => '<span class="reason">' + esc(reason) + '</span>').join('') + '</div>' +
          '<p class="muted">' + esc(item.nextStep) + '</p>' +
          '<div class="actions">' +
          '<button class="button" onclick="sendFeedback(\'' + esc(item.userId) + '\', \'' + esc(item.variantId) + '\', 5)">Mark strong fit</button>' +
          '<button class="button secondary" onclick="sendFeedback(\'' + esc(item.userId) + '\', \'' + esc(item.variantId) + '\', 2)">Mark poor fit</button>' +
          '</div></article>'
        ).join('');
      }

      function renderPackets(state) {
        document.getElementById('packets').innerHTML = state.integrations.map((packet) =>
          '<article class="packet">' +
          '<div class="segment-top"><strong>' + esc(packet.name) + '</strong><span class="pill">' + esc(packet.endpoint) + '</span></div>' +
          '<p class="muted">' + esc(packet.description) + ' ' + esc(packet.recordCount) + ' records.</p>' +
          '<pre>' + esc(JSON.stringify(packet.payload, null, 2)) + '</pre>' +
          '</article>'
        ).join('');
      }

      async function sendFeedback(userId, variantId, rating) {
        const response = await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, variantId, rating, comment: 'Synthetic dashboard feedback' })
        });
        if (!response.ok) {
          document.getElementById('status').textContent = 'Feedback was rejected by the local demo endpoint.';
          return;
        }

        document.getElementById('status').textContent = 'Synthetic feedback saved in memory and recommendations refreshed.';
        render(await response.json());
      }

      function render(state) {
        document.getElementById('generated').textContent = 'Seed generated ' + new Date(state.generatedAt).toLocaleDateString();
        renderMetrics(state);
        renderSegments(state);
        renderFlags(state);
        renderRecommendations(state);
        renderPackets(state);
      }

      loadState().then(render).catch((error) => {
        document.getElementById('status').textContent = error.message;
      });
    </script>
  </body>
</html>`;
}
