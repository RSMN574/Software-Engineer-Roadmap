/* 產生搜尋引擎能收錄的靜態頁。
   用法：node tools/build-pages.js（需要 playwright；NODE_PATH 找不到時先 npm i -D playwright）
   做法：用瀏覽器開啟 index.html，逐頁讀取互動版畫出來的內容，去掉按鈕與個人進度後寫成 pages/<代號>.html。
   內容只有 index.html 一份，這裡不另外寫文字。修改網站後重新執行，並一起提交 pages/、sitemap.xml、404.html 與 og.png。 */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "pages"), BASE = "https://rsmn574.github.io/Software-Engineer-Roadmap/", SITE = "軟體工程師學習地圖";
/* 只有互動或個人資料、沒有可閱讀內容的頁面，連到互動版 */
const SKIP = new Set(["map", "route", "graph", "claudemd", "calc", "mind", "quiz", "fwquiz", "tmquiz", "wrong", "assess", "cards", "plan", "progress", "analytics", "proof", "guide", "changelog", "spec"]);
const WORKERS = 4;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* 在瀏覽器裡執行：切到指定頁面，回傳整理過的 HTML */
async function grab(list) {
  const out = [];
  for (const { id, page } of list) {
    if (decodeURIComponent(location.hash.slice(1)) !== id) { const w = new Promise(r => { addEventListener("hashchange", () => setTimeout(r, 0), { once: true }); setTimeout(r, 3000); }); location.hash = id; await w; if (decodeURIComponent(location.hash.slice(1)) !== id) throw Error("無法切換到 " + id); }
    const node = id.startsWith("n-"), src = document.querySelector(node ? "#drawer" : "#view");
    if (!node && id !== page && document.getElementById(id)) { out.push({ id, anchor: true }); continue; }
    const el = document.createElement("main"); el.innerHTML = src.innerHTML; el.id = "view";
    if (node) { el.className = "stat-node"; el.querySelectorAll("#qbox,.dnav,#dn-rub").forEach(x => x.remove()); el.querySelectorAll(".dsec").forEach(x => { if (/^(學習狀態與驗收|我的筆記|間隔複習)/.test((x.querySelector("h3") || {}).textContent || "")) x.remove(); }); }
    el.querySelectorAll('p a[href^="#graph"]').forEach(x => x.closest("p").remove());
    el.querySelectorAll(".amst button").forEach(b => { const d = document.createElement("div"); d.append(...b.childNodes); b.replaceWith(d); });   /* 架構圖的步驟：靜態頁保留文字 */
    el.querySelectorAll("p").forEach(p => { p.innerHTML.includes("點一個步驟，只看那一步經過的元件。") && (p.innerHTML = p.innerHTML.replace("點一個步驟，只看那一步經過的元件。", "")); });
    el.querySelectorAll("script,style.app,button,select,textarea,form,.field,.tool,.seg,.hbar,.pill:not(.opt),[hidden],[data-reset]").forEach(x => x.remove());
        el.querySelectorAll("label.ck").forEach(x => { if (/^\s*(我?已學完|我完成了|我?已學會|我?已完成|勾選)/.test(x.textContent) || !x.textContent.trim()) { x.remove(); return; } const d = document.createElement("p"); d.className = "ckl"; d.innerHTML = x.innerHTML; d.querySelectorAll("input").forEach(y => y.remove()); x.replaceWith(d); });
    el.querySelectorAll("label").forEach(x => { if (x.htmlFor || x.querySelector("input")) x.remove(); });
    el.querySelectorAll("input").forEach(x => x.remove());
    el.querySelectorAll("h3").forEach(x => { x.innerHTML = x.innerHTML.replace(/，0\/\d+(?=）)/, ""); });
    el.querySelectorAll(".hit").forEach(x => x.classList.remove("hit"));
    el.querySelectorAll("details").forEach(x => { x.open = true; });
    el.querySelectorAll(".row,.cats").forEach(x => { if (!x.textContent.trim()) x.remove(); });
    el.querySelectorAll("[aria-live],[tabindex]").forEach(x => { x.removeAttribute("aria-live"); x.removeAttribute("tabindex"); });
    const h2 = el.querySelector("h2"), t = h2 ? h2.textContent.trim() : "";
    if (h2) { const h = document.createElement("h1"); h.innerHTML = h2.innerHTML; h.className = "ph1"; h2.replaceWith(h); }
    const pn = document.querySelector("#pnav .pager");
    out.push({ id, t, html: el.innerHTML + (pn ? pn.outerHTML : ""), text: el.textContent.length });
  }
  return out;
}

(async () => {
  const browser = await chromium.launch(), app = "file://" + path.join(ROOT, "index.html");
  const open = async () => { const c = await browser.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); p.on("pageerror", e => { console.error("index.html 執行錯誤，停止產生：\n" + e.stack); process.exit(1); }); await p.route(/^https?:/, r => r.abort()); await p.goto(app, { waitUntil: "domcontentloaded" }); await p.waitForFunction(() => window.RM && RM.site, null, { polling: 100 }); return p; };
  const p0 = await open();
  const { pages, nodes } = await p0.evaluate(() => RM.site());
  const strip = h => h.replace(/^#/, "");
  const jobs = [], info = {};
  pages.forEach(p => {
    info[p.i] = { page: p, x: p };
    if (!SKIP.has(p.i)) jobs.push({ id: p.i, page: p.i });
    p.k.forEach(x => { if (x.url) return; const id = strip(x.h); info[id] = { page: p, x }; if (!SKIP.has(p.i) || p.i === "map") jobs.push({ id, page: p.i }); });
  });
  nodes.forEach(d => d.k.forEach(x => { const id = strip(x.h); info[id] = { page: pages[0], x, d }; jobs.push({ id, page: "map" }); }));
  const res = (await Promise.all([...Array(WORKERS)].map(async (_, i) => { const p = i ? await open() : p0, mine = jobs.filter((_, k) => k % WORKERS === i), r = []; for (let k = 0; k < mine.length; k += 40) r.push(...await p.evaluate(grab, mine.slice(k, k + 40))); return r; }))).flat();
  const by = Object.fromEntries(res.map(r => [r.id, r])), made = jobs.filter(j => !by[j.id].anchor && by[j.id].text > 60), has = new Set(made.map(j => j.id)); has.add("guide");
  const href = id => id === "guide" ? "index.html" : has.has(id) ? encodeURI(id) + ".html" : by[id] && by[id].anchor && has.has(info[id].page.i) ? info[id].page.i + ".html#" + id : id === "map" ? "../index.html" : "../index.html#" + id;
  const fix = (html, self) => html.replace(/<a ([^>]*?)href="#([^"]*)"([^>]*)>/g, (m, a, id, b) => { const j = /data-jump="([^"]+)"/.exec(a + b); return j ? `<a href="#${j[1]}">` : `<a ${a}href="${href(id.replace(/&amp;/g, "&"))}"${b}>`; }).replace(/ (?:data-(?!l=)[a-z]+|aria-pressed)="[^"]*"/g, "")
    /* 站內圖片與檔案：index.html 在上一層 */
    .replace(/(<(?:img|source|video|a|image|use)\b[^>]*?\s(?:src|poster|href)=")(?!https?:|data:|mailto:|#|\/|\.\.\/|[^"]*\.html(?:["#]))([^"]+")/g, "$1../$2")
    .replace(/(<(?:img|source)\b[^>]*?) srcset="([^"]+)"/g, (m, q, v) => v.includes("data:") ? m : `${q} srcset="${v.split(",").map(u => (/^\s*(https?:|\/|\.\.\/)/.test(u) ? "" : "../") + u.trim()).join(", ")}"`);

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), first = html.indexOf("<script>/* data/");
  const css = [...html.slice(0, first).matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1].trim()).join("\n") + `
/* 靜態頁 */
body{padding-bottom:0!important}.sthead{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;padding-block:10px}.sthead nav{display:flex;flex-wrap:wrap;gap:0 16px;flex:1}.sthead nav a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;text-decoration:none}.sthead .btn{text-decoration:none}
.stbody .ten2{margin-top:4px}.ph1{font-size:clamp(26px,3.4vw,40px)}.stbody{max-width:1480px;margin:0 auto;padding:0 clamp(16px,3vw,32px) 48px}.stbody #view{padding-top:8px}.stat-node{max-width:900px}.stat-node .dhead{position:static}.ckl{margin:6px 0;padding-left:14px;border-left:3px solid var(--soft2)}.up,.copy{display:none}
@media(max-width:900px){.sthead nav{order:3;flex:1 0 100%}}`;
  const groups = [...new Set(pages.map(p => p.g))];
  const shell = ({ file, title, desc, crumbs, body, live, ld }) => `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}pages/${file === "index.html" ? "" : file}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${SITE}">
<meta property="og:locale" content="zh_TW">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}pages/${file === "index.html" ? "" : file}">
<meta property="og:image" content="${BASE}og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg">
<link rel="stylesheet" href="site.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], ...(c[1] ? { item: new URL(c[1], BASE + "pages/").href } : {}) })) }, ...ld] }).replace(/</g, "\\u003c")}</script>
</head>
<body data-view="page">
<a class="skip" href="#view">跳到主要內容</a>
<header class="top"><div class="topin sthead"><a class="logo" href="../index.html">${SITE}</a><nav aria-label="主要導覽">${groups.map((g, i) => `<a href="index.html#g${i}">${esc(g)}</a>`).join("")}</nav><a class="btn pri" href="${live}">開啟互動版</a></div></header>
<nav class="crumbs" aria-label="目前位置"><ol>${crumbs.map(c => `<li>${c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span aria-current="page">${esc(c[0])}</span>`}</li>`).join("")}</ol></nav>
<div class="stbody"><main id="view" tabindex="-1">${body}</main></div>
<footer class="foot"><span>這是文字版。測驗、進度與搜尋請用<a href="${live}">互動版</a>。</span><a href="index.html">全站目錄</a><a href="https://github.com/RSMN574/Software-Engineer-Roadmap">GitHub 原始碼</a></footer>
</body>
</html>
`;
  const clip = (s, n = 150) => { s = s.replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  const files = {};
  made.forEach(({ id }) => {
    const { page, x, d } = info[id], r = by[id], top = x === page, gi = groups.indexOf(page.g), file = id + ".html";
    const crumbs = [["首頁", "../index.html"], [page.g, "index.html#g" + gi]];
    if (!top) crumbs.push([page.l, SKIP.has(page.i) ? "index.html#p-" + page.i : page.i + ".html"]);
    if (d) crumbs.push([d.l, href("d-" + d.d)]);
    crumbs.push([x.l]);
    let body = fix(r.html, id);
    /* 有側欄的頁面（競程、資安）標題是整個模組，補上這一頁自己的標題 */
    if (!top && r.t === (by[page.i] || {}).t) body = `<h1 class="ph1">${esc(x.l)}</h1>` + body.replace(/<h1 class="ph1">([\s\S]*?)<\/h1>/, '<p class="muted">$1</p>');
    const kind = d ? d.l : x.g && !top ? page.l + "・" + x.g : top ? page.g : page.l;
    const desc = clip((x.s || "") + ((x.s || "").length < 60 ? `${/[。！？]$/.test(x.s || "") || !x.s ? "" : "。"}${x.l}的說明、重點與相關主題，收錄在${SITE}的${top ? page.g : page.l}。` : ""));
    files[file] = shell({ file, title: `${x.l}｜${kind}｜${SITE}`, desc, crumbs, body, live: "../index.html#" + id, ld: page.i === "terms" && !top ? [{ "@type": "DefinedTerm", name: x.l, description: x.s, inDefinedTermSet: BASE + "pages/terms.html" }] : [] });
  });
  /* 全站目錄 */
  const li = x => `<li><a href="${x.url ? esc(x.url) : href(strip(x.h))}"${x.url ? ' rel="noopener"' : ""}>${esc(x.l)}</a></li>`;
  const dir = `<h1 class="ph1">全站目錄</h1><p class="lead">${pages.length} 個頁面與所有內容的文字版。測驗、進度、搜尋與命令列在<a href="../index.html">互動版</a>。</p>` + groups.map((g, i) => `<section class="sec" id="g${i}"><h2 style="font-size:24px">${esc(g)}</h2>${pages.filter(p => p.g === g).map(p => `<div id="p-${p.i}" style="margin-top:18px"><h3><a href="${has.has(p.i) && p.i !== "guide" ? p.i + ".html" : p.i === "guide" ? "../index.html#guide" : "../index.html#" + p.i}">${esc(p.l)}</a></h3><p>${esc(p.s)}</p>${p.k.length && p.i !== "learn" ? `<ul class="kidl">${p.k.map(li).join("")}</ul>` : ""}${p.i === "map" ? nodes.map(d => `<h4>${esc(d.l)}</h4><ul class="kidl">${d.k.map(li).join("")}</ul>`).join("") : ""}</div>`).join("")}</section>`).join("");
  files["index.html"] = shell({ file: "index.html", title: `全站目錄｜${SITE}`, desc: `${SITE}的全部內容：${pages.filter(p => p.k.length).slice(0, 14).map(p => p.l).join("、")}等 ${pages.length} 個頁面。`, crumbs: [["首頁", "../index.html"], ["全站目錄"]], body: dir, live: "../index.html#guide", ld: [] });

  /* 沒有改變的頁面保留原本的更新日期 */
  const oldMap = fs.existsSync(path.join(ROOT, "sitemap.xml")) ? Object.fromEntries([...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)/g)].map(m => [m[1], m[2]])) : {};
  const day = await p0.evaluate(() => RM.versions[0].day), rows = [`<url><loc>${BASE}</loc><lastmod>${day}</lastmod></url>`];
  fs.mkdirSync(OUT, { recursive: true });
  fs.readdirSync(OUT).filter(f => f.endsWith(".html") && !files[f]).forEach(f => fs.unlinkSync(path.join(OUT, f)));
  Object.entries(files).forEach(([f, s]) => {
    const t = path.join(OUT, f), loc = BASE + "pages/" + (f === "index.html" ? "" : encodeURI(f)), same = fs.existsSync(t) && fs.readFileSync(t, "utf8") === s;
    if (!same) fs.writeFileSync(t, s);
    rows.push(`<url><loc>${esc(loc)}</loc><lastmod>${same && oldMap[loc] || day}</lastmod></url>`);
  });
  fs.writeFileSync(path.join(OUT, "site.css"), css);
  fs.writeFileSync(path.join(OUT, "icon.svg"), decodeURIComponent(html.match(/href="data:image\/svg\+xml,([^"]+)"/)[1]));
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`);
  fs.writeFileSync(path.join(ROOT, "404.html"), `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>找不到頁面｜${SITE}</title><link rel="stylesheet" href="${BASE}pages/site.css"></head><body><main class="stbody" style="padding-top:60px"><h1 class="ph1">找不到這個頁面</h1><p class="lead">網址可能打錯，或內容已經移動。</p><p class="row"><a class="btn pri" href="${BASE}">回到首頁</a> <a class="btn" href="${BASE}pages/">全站目錄</a></p></main></body></html>\n`);
  /* 分享圖 */
  const n = await p0.evaluate(() => [RM.nodes.length, RM.site().pages.reduce((a, p) => a + p.k.length, RM.nodes.length)]);
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.setContent(`<style>body{margin:0;background:#fff;color:#0a0a0a;font-family:"Noto Sans TC","Noto Sans CJK TC","PingFang TC","WenQuanYi Zen Hei",sans-serif;border-top:24px solid #0a0a0a;height:606px;box-sizing:border-box;padding:70px 80px;position:relative}h1{font-size:92px;line-height:1.15;margin:0;font-weight:900}p{font-size:36px;margin:28px 0}i{position:absolute;right:80px;top:70px;width:72px;height:72px;background:#e4002b}div{position:absolute;bottom:64px;display:flex;gap:64px;font-size:28px}b{display:block;font-size:72px;line-height:1.1}b.r{color:#e4002b}</style><i></i><h1>軟體工程師<br>學習地圖</h1><p>繁體中文的互動式學習路線圖</p><div><span><b class="r">${n[0]}</b>知識節點</span><span><b>${n[1].toLocaleString("en-US")}</b>項內容</span><span><b>${pages.length}</b>個頁面</span></div>`);
  await og.screenshot({ path: path.join(ROOT, "og.png") });
  await browser.close();
  console.log(`${Object.keys(files).length} 頁，${(Object.values(files).reduce((a, s) => a + Buffer.byteLength(s), 0) / 1e6).toFixed(1)} MB；連到列表的項目 ${res.filter(r => r.anchor).length} 個；內容過短略過 ${jobs.length - made.length - res.filter(r => r.anchor).length} 個`);
})().catch(e => { console.error(e); process.exit(1); });
