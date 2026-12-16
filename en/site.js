{
  // ✏️ 改成你的 WhatsApp 号码：60 开头，不要加号、空格或横线
  const WHATSAPP = "60127763898";

  // WhatsApp 按钮：每个按钮的 data-wa 是预设的开场白
  for (const a of document.querySelectorAll("[data-wa]")) {
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  }

  // 年底倒数：距离今年 12 月 31 日还有几天
  const now = new Date();
  const end = new Date(now.getFullYear(), 11, 31);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((end - today) / 86400000);
  for (const el of document.querySelectorAll("[data-year]")) el.textContent = now.getFullYear();
  for (const el of document.querySelectorAll("[data-days]")) el.textContent = days;

  // PRS 省税计算器（YA2026 居民个人所得税率）
  const calc = document.getElementById("calc");
  if (calc) {
    const bands = [[5000,0],[20000,.01],[35000,.03],[50000,.06],[70000,.11],[100000,.19],[400000,.25],[600000,.26],[2000000,.28],[Infinity,.30]];
    const tax = (ci) => {
      let t = 0, prev = 0;
      for (const [cap, r] of bands) {
        if (ci <= prev) break;
        t += (Math.min(ci, cap) - prev) * r;
        prev = cap;
      }
      return t;
    };
    const rateOf = (ci) => { let prev = 0; for (const [cap, r] of bands) { if (ci <= cap) return r; prev = cap; } return .30; };
    const income = document.getElementById("income");
    const prs = document.getElementById("prs");
    const out = document.getElementById("saved");
    const rate = document.getElementById("rate");
    const hint = document.getElementById("hint");
    const fmt = (n) => "RM" + Math.round(n).toLocaleString("en-MY");
    const run = () => {
      const ci = Math.max(0, Number(income.value) || 0);
      const p = Math.max(0, Number(prs.value) || 0);
      const relief = Math.min(p, 3000, ci);
      const saved = tax(ci) - tax(ci - relief);
      out.textContent = fmt(saved);
      rate.textContent = Math.round(rateOf(ci) * 100) + "%";
      hint.textContent = p > 3000
        ? "Only RM3,000 can be claimed; the amount above that is not counted."
        : saved === 0
          ? "At this income you pay no tax anyway, so PRS relief won’t help much."
          : "Put in " + fmt(relief) + ", and you save about " + fmt(saved) + " in tax.";
    };
    income.addEventListener("input", run);
    prs.addEventListener("input", run);
    for (const b of document.querySelectorAll("[data-income]")) {
      b.addEventListener("click", () => { income.value = b.dataset.income; run(); });
    }
    run();
  }
}
