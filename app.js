// ===== Einstellungen =====
const SERVER_IP = 'xerlak.de';
const DISCORD_URL = 'https://discord.gg/psSjBYSEuJ'; // Discord-Einladungslink eintragen, z. B. 'https://discord.gg/abc123'
// =========================
const P = {home:'M3 11l9-8 9 8M5 10v10h14V10',play:'M8 5v14l11-7z',build:'M4 21V8l6-4v17M10 21V11l10 3v7M3 21h18',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',coin:'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.6S13 12 12 12s-2.5.4-2.5 1.5S10.5 15 12 15s2.5-.5 2.5-1.5',users:'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8M22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8',sword:'M14 4l6-1-1 6-9 9-3-3zM6 16l-3 3M8 19l-2 2',map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',cube:'M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7',pet:'M12 14c-3 0-5 2-5 4 0 1.5 1.5 2 3 2h4c1.5 0 3-.5 3-2 0-2-2-4-5-4zM6 9a1.8 2.2 0 100-4 1.8 2.2 0 000 4zM18 9a1.8 2.2 0 100-4 1.8 2.2 0 000 4zM10 7a1.6 2 0 100-4 1.6 2 0 000 4zM14 7a1.6 2 0 100-4 1.6 2 0 000 4z',chat:'M21 12a8 8 0 01-11.5 7.2L4 20l1-4.5A8 8 0 1121 12z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',trophy:'M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3',book:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2M4 19a2 2 0 002 2h13',lock:'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',mic:'M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM5 11a7 7 0 0014 0M12 18v3',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'};
const ic = n => `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
document.querySelectorAll('[data-ic]').forEach(e => e.innerHTML = ic(e.dataset.ic));

const here = (document.body.dataset.page || 'start');
const links = [['start','/index.html','Start','home'],['spielen','/spielen.html','Spielen','play'],['modi','/modi.html','Spielmodi','map'],['raenge','/raenge.html','Ränge','trophy'],['regeln','/regeln.html','Regeln &amp; FAQ','book']];
const base = location.pathname.endsWith('/') || location.pathname.endsWith('.html') ? '' : '';
const href = u => '.' + u;
document.head.insertAdjacentHTML('beforeend','<link rel="icon" href="logo.webp" type="image/webp">');
document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">Zum Inhalt springen</a>
<div class="bar" id="bar">
  <button class="pill" id="ipbtn" aria-label="Server-IP kopieren"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>${SERVER_IP}</span><i></i><span class="pc" id="pcount"><span class="dot"></span></span></button>
  <button class="pill burger" id="burger" aria-label="Navigation öffnen" aria-expanded="false"><span></span></button>
</div>
<nav class="menu" aria-label="Navigation"><div class="mh"><span><img class="mini" src="logo.webp" alt="">XERLAK.DE</span><a href="${href('/index.html')}">Zur Startseite</a></div><div class="g">
${links.map(l => `<a href="${href(l[1])}" class="${l[0]===here?'cur':''}"><span>${l[2]}</span></a>`).join('')}
<a href="#discord" data-discord><span>Discord</span><small>Community</small></a>
</div></nav>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap"><p style="margin-bottom:10px"><img class="mini" src="logo.webp" alt=""><b style="color:var(--tx);font-family:var(--mono);letter-spacing:.1em">XERLAK.DE</b></p>
<p><a href="${href('/index.html')}">Start</a><a href="${href('/spielen.html')}">Spielen</a><a href="${href('/modi.html')}">Spielmodi</a><a href="${href('/raenge.html')}">Ränge</a><a href="${href('/regeln.html')}">Regeln</a><a data-discord href="#discord">Discord</a></p>
<p style="margin-top:12px">Minecraft ist eine Marke von Mojang Studios / Microsoft. XERLAK.DE ist nicht mit Mojang oder Microsoft verbunden.</p></div></footer><div id="toast">IP kopiert: ${SERVER_IP}</div>`);

const bar = document.getElementById('bar'), burger = document.getElementById('burger');
burger.onclick = () => { const o = document.body.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
document.addEventListener('click', e => { if (document.body.classList.contains('open') && !e.target.closest('.menu,.bar')) { document.body.classList.remove('open'); } });
document.querySelectorAll('[data-discord]').forEach(a => { if (DISCORD_URL) { a.href = DISCORD_URL; a.target = '_blank'; a.rel = 'noopener'; } });

const toast = document.getElementById('toast');
async function copyIp() { try { await navigator.clipboard.writeText(SERVER_IP); } catch {} toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); }
document.getElementById('ipbtn').onclick = copyIp;
document.querySelectorAll('[data-copy]').forEach(e => e.onclick = copyIp);

// Live-Status über die öffentliche API api.mcsrvstat.us
(async () => {
  const pc = document.getElementById('pcount');
  try {
    const d = await (await fetch('https://api.mcsrvstat.us/3/' + SERVER_IP)).json();
    if (d.online) { pc.innerHTML = `<span class="dot on"></span> ${d.players.online}`; document.querySelectorAll('[data-online]').forEach(e => e.textContent = d.players.online); }
    else pc.innerHTML = '<span class="dot"></span> offline';
  } catch { pc.innerHTML = '<span class="dot"></span> –'; }
})();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.rv').forEach(e => io.observe(e));

// Hero-Hintergrund: Neon-Skyline (oder eigenes Bild hero.jpg, falls vorhanden)
const sky = document.getElementById('sky');
if (sky) {
  const probe = new Image(); probe.onload = () => { sky.remove(); const h = document.querySelector('.hero'); h.classList.add('photo'); h.style.backgroundImage = 'url(hero.jpg)'; }; probe.src = 'hero.jpg';
  const x = sky.getContext('2d'); let W, H, B = [], S = [], t = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function init() {
    W = sky.width = sky.offsetWidth; H = sky.height = sky.offsetHeight; B = []; S = [];
    for (let l = 0; l < 3; l++) { let px = -20; while (px < W + 40) { const w = rnd(28, 90) * (1 + l * .3), h = rnd(H * .18, H * (.42 + l * .1)); B.push({ x: px, w, h, l, hue: Math.random() < .7 ? 195 : 280, win: Math.random() }); px += w + rnd(-6, 10); } }
    for (let i = 0; i < 70; i++) S.push({ x: rnd(0, W), y: rnd(0, H * .55), r: rnd(.3, 1.3), p: rnd(0, 6) });
  }
  function draw() {
    t += .016; x.clearRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04060d'); g.addColorStop(.55, '#0b1740'); g.addColorStop(1, '#1b0f48'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (const s of S) { x.fillStyle = `rgba(200,225,255,${.3 + .5 * Math.sin(t * 2 + s.p)})`; x.fillRect(s.x, s.y, s.r, s.r); }
    const gl = x.createRadialGradient(W * .5, H * .78, 10, W * .5, H * .78, W * .6); gl.addColorStop(0, 'rgba(25,211,255,.28)'); gl.addColorStop(1, 'rgba(25,211,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H);
    for (const b of B.sort((a, c) => a.l - c.l)) {
      const y = H - b.h, a = .35 + b.l * .3;
      x.fillStyle = `hsla(${b.hue},60%,${5 + b.l * 3}%,1)`; x.fillRect(b.x, y, b.w, b.h);
      x.strokeStyle = `hsla(${b.hue},100%,60%,${a})`; x.lineWidth = 1; x.strokeRect(b.x + .5, y + .5, b.w, b.h);
      if (b.l > 0) for (let wy = y + 10; wy < H - 6; wy += 11) for (let wx = b.x + 6; wx < b.x + b.w - 6; wx += 9) { const k = Math.sin(wx * 12.9 + wy * 7.1 + b.win * 90) * 43758; if (k - Math.floor(k) > .62) { x.fillStyle = `hsla(${b.hue},100%,${60 + 10 * Math.sin(t + wx)}%,${.55 * a + .2})`; x.fillRect(wx, wy, 4, 5); } }
    }
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) requestAnimationFrame(draw);
  }
  addEventListener('resize', init); init(); draw();
}

// Discord-Widget: wer ist gerade online (nur wenn das Widget im Discord aktiv ist)
const dcBox = document.getElementById('dcteam');
if (dcBox) {
  fetch('https://discord.com/api/guilds/1582747811663970506/widget.json').then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !d.members) return;
    document.getElementById('dcn').textContent = d.presence_count + ' Mitglieder online';
    const box = document.getElementById('dcm');
    d.members.slice(0, 40).forEach(m => {
      const s = document.createElement('span'), i = document.createElement('img');
      i.src = m.avatar_url; i.alt = ''; i.loading = 'lazy';
      s.append(i, m.username); box.append(s);
    });
    dcBox.hidden = false;
  }).catch(() => {});
}
