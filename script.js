(function () {
  const cfg = window.REELER_SITE_CONFIG || {};

  // Apply config links & pricing
  const setHref = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  setHref('btnDlMac', cfg.macDownloadUrl);
  setHref('btnDlWin', cfg.winDownloadUrl);
  setHref('btnBuyCard', cfg.lemonSqueezyCheckoutUrl);
  setHref('btnBuyTelegram', cfg.telegramBuyUrl);

  if (cfg.version) {
    const vEl = document.getElementById('siteVersion');
    if (vEl) vEl.textContent = cfg.version;
  }
  if (cfg.priceUsd) {
    const pEl = document.getElementById('priceUsd');
    if (pEl) pEl.textContent = cfg.priceUsd;
  }
  if (cfg.priceUzs) {
    const uEl = document.getElementById('priceUzs');
    if (uEl) uEl.textContent = `yoki ${cfg.priceUzs}`;
  }

  // Copy Mac Gatekeeper command
  const btnCopy = document.getElementById('btnCopyCmd');
  const macCmd = document.getElementById('macFixCmd');
  btnCopy?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(macCmd.textContent.trim());
      btnCopy.textContent = '✓ Nusxalandi';
      setTimeout(() => (btnCopy.textContent = 'Nusxalash'), 2000);
    } catch {
      btnCopy.textContent = 'Qo‘lda nusxalang';
    }
  });

  // Showcase mode switcher
  const stage = document.getElementById('showcaseStage');
  document.querySelectorAll('.sc-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sc-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (stage) stage.dataset.mode = btn.dataset.sc;
    });
  });

  // Live kinetic words preview loop
  const demoWords = [
    'Even', 'though', "we're", 'going', 'through', 'it',
    'And', 'it', 'makes', 'you', 'feel', 'alive',
    'Through', 'the', 'distance', 'and', 'the', 'time', 'between', 'us',
  ];
  let idx = 0;
  const elPrev = document.getElementById('scPrev');
  const elHero = document.getElementById('scHero');
  const elUp1 = document.getElementById('scUp1');
  const elUp2 = document.getElementById('scUp2');

  function stepKinetic() {
    if (!elHero) return;
    const len = demoWords.length;
    elPrev.textContent = demoWords[(idx - 1 + len) % len];
    elHero.textContent = demoWords[idx % len];
    elUp1.textContent = demoWords[(idx + 1) % len];
    elUp2.textContent = demoWords[(idx + 2) % len];
    idx = (idx + 1) % len;
  }
  stepKinetic();
  setInterval(stepKinetic, 620);

  // Live animated EQ bars in hero preview
  function buildBars(containerId, count) {
    const el = document.getElementById(containerId);
    if (!el) return [];
    const spans = [];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      el.appendChild(s);
      spans.push(s);
    }
    return spans;
  }
  const miniBars = buildBars('scMiniEq', 26);
  const vizBars = buildBars('scVizBars', 32);

  let phase = 0;
  setInterval(() => {
    phase += 0.35;
    miniBars.forEach((s, i) => {
      const dist = Math.abs(i - miniBars.length / 2) / (miniBars.length / 2);
      const h = Math.max(6, (1 - dist * 0.72) * (14 + Math.abs(Math.sin(phase + i * 0.55)) * 28));
      s.style.height = `${h.toFixed(0)}px`;
    });
    vizBars.forEach((s, i) => {
      const dist = Math.abs(i - vizBars.length / 2) / (vizBars.length / 2);
      const h = Math.max(10, (1 - dist * 0.62) * (18 + Math.abs(Math.cos(phase * 1.15 + i * 0.48)) * 54));
      s.style.height = `${h.toFixed(0)}px`;
    });
  }, 110);

  // Live clock preview
  const clockEl = document.getElementById('scClockTime');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }
  updateClock();
  setInterval(updateClock, 10000);
})();
