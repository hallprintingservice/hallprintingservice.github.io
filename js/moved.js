/* "আমরা নতুন সাইটে এসেছি" ব্যানার — সব পেজের ওপরে।
   বন্ধ করতে চাইলে: এই ফাইলের <script> লাইন পেজ থেকে মুছুন। */
(function(){
  const NEW_SITE = 'https://printme.storiqo.com';
  const css = `
  .mvbar{flex:none;position:relative;z-index:50;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;
    padding:9px 14px 9px 64px;background:#ff5a36;color:#fff;font:600 14px/1.35 'Hind Siliguri','Arimo',sans-serif;text-align:center}
  .mvbar a{background:#fff;color:#c63a1a;padding:5px 14px;border-radius:999px;font-weight:700;text-decoration:none;white-space:nowrap}
  .mvbar small{display:block;width:100%;font-weight:400;opacity:.92;font-size:12px}
  body.lg .mvbar{padding-left:14px}
  @media (min-width:900px){ body.lg{ --u:min(calc(100vw / 1536), calc((100dvh - var(--mvh,0px)) / 1024)) !important } }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const bar = document.createElement('div'); bar.className = 'mvbar'; bar.id = 'mvBar';
  bar.innerHTML = '<span>🎉 আমরা নতুন সাইটে এসেছি! অর্ডার, হিসাব সব এখন নতুন সাইটে।</span>' +
    '<a href="' + NEW_SITE + '">নতুন সাইটে যান →</a>' +
    '<small>New site is live — orders and accounts have moved.</small>';
  document.body.insertBefore(bar, document.body.firstChild);
  const fit = () => document.documentElement.style.setProperty('--mvh', bar.offsetHeight + 'px');
  fit(); addEventListener('resize', fit); addEventListener('load', fit);
})();
