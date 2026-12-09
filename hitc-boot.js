/* Head In The Clouds - avvio (provegeneraligdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "hitc:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'hitc:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'hitc-skin');
  /* tema: notte (predefinito) o giorno */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo questa schermata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:flex;position:fixed;inset:0;z-index:9;align-items:center;justify-content:center;padding:24px;overflow:hidden;background:#07060a;font-family:Karla,"Segoe UI",Arial,sans-serif;color:#ece8f2}' +
    '#al-gate .eg-bg{position:absolute;inset:-3%;background:url("https://images.unsplash.com/photo-1634887526802-7b6011aacedc?w=2000&q=60&auto=format&fit=crop") center/cover no-repeat;filter:grayscale(.6) sepia(.35) hue-rotate(218deg) saturate(1.4) brightness(.5) contrast(1.1);animation:eg-drift 40s ease-in-out infinite alternate}' +
    '@keyframes eg-drift{from{transform:scale(1.04) translateX(-1%)}to{transform:scale(1.1) translateX(1%)}}' +
    '#al-gate .eg-veil{position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 50% 50%,rgba(7,6,10,.15),rgba(7,6,10,.9) 82%)}' +
    '#al-gate .al-box{position:relative;width:100%;max-width:560px;text-align:center;padding:40px 40px 30px}' +
    '#al-gate .al-k{margin:0 0 6px;font:italic 700 10px/1 "Space Mono",monospace;letter-spacing:.26em;text-transform:uppercase;color:#bba7de}' +
    '#al-gate h1{margin:0 0 18px;font:400 88px/.9 UnifrakturMaguntia,"Old English Text MT",Georgia,serif;text-transform:lowercase;color:transparent;-webkit-text-stroke:1.5px #fff;text-shadow:0 0 34px rgba(120,92,170,.6)}' +
    '#al-gate h1 span{display:block}' +
    '#al-gate p{margin:0 auto 26px;max-width:430px;font:italic 500 21px/1.45 "Cormorant Garamond",Georgia,serif;color:rgba(255,255,255,.88)}' +
    '#al-gate .al-actions{display:flex;gap:10px;justify-content:center}' +
    '#al-gate a.al-btn{flex:1;max-width:200px;display:inline-block;padding:14px 16px 13px;font:italic 800 13px/1 Montserrat,Arial,sans-serif;letter-spacing:0;text-transform:lowercase;text-decoration:none;border:1px solid rgba(255,255,255,.5);color:#fff;background:rgba(7,6,10,.35);transition:background .2s,border-color .2s}' +
    '#al-gate a.al-btn.is-main{background:#4c3c60;border-color:#4c3c60}' +
    '#al-gate a.al-btn:hover{border-color:#fff}' +
    '#al-gate small{display:block;margin-top:24px;font:italic 700 9.5px/1.5 "Space Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55)}' +
    '#al-gate .eg-line{display:block;width:120px;height:1px;margin:0 auto 22px;background:linear-gradient(90deg,#cf3a46,#8a5aa8,#4d78dc)}' +
    '@media (max-width:560px){#al-gate h1{font-size:56px}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="eg-bg"></div><div class="eg-veil"></div><div class="al-box">' +
    '<div class="al-k">due universi &middot; un solo cielo</div>' +
    '<h1><span>head in the</span><span>clouds</span></h1><i class="eg-line"></i>' +
    '<p>Eroi Marvel e DC, da sempre sotto lo stesso cielo. Accedi con il tuo account ForumFree, oppure registrati, per entrare in scena.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089934">registrati</a></div>' +
    '<small>gdr play by forum &middot; marvel &amp; dc &middot; personaggi canon</small></div>';
  b.appendChild(g);
})();
