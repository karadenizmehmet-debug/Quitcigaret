/* Nefes – başlatma
   Mehmet Karadeniz, 2026-2027 */

/* ================= Başlat ================= */
function start(){
  $('nav').style.display='block';
  $('motto').textContent = MOTTOS[Math.floor(Date.now()/D) % MOTTOS.length];
  pruneFired(); save(false);
  go('home');
  clearInterval(tickT); tickT=setInterval(tick,1000);
  scheduleNative();
  try{ navigator.storage && navigator.storage.persist && navigator.storage.persist(); }catch(e){}
  gdInit();
}
if('serviceWorker' in navigator && location.protocol.startsWith('http')){ window.addEventListener('load', ()=>navigator.serviceWorker.register('sw.js').catch(()=>{})); }
applyI18n();
document.querySelectorAll('.app-ver').forEach(e => { e.textContent = CONFIG.appVersion; });
/* Gece / gündüz: varsayılan gece; seçim nefes_tema anahtarında, kullanıcı verisinden (nefes_v2) ayrı durur. */
function temaRenk(){ document.querySelector('meta[name=theme-color]').content = document.documentElement.dataset.theme === 'light' ? '#f3f5f1' : '#0a0c0b'; }
function temaDegistir(){
  const r = document.documentElement, t = r.dataset.theme === 'light' ? 'dark' : 'light';
  if(t === 'light') r.dataset.theme = t; else delete r.dataset.theme;
  try{ localStorage.setItem('nefes_tema', t); }catch(e){}
  temaRenk();
}
temaRenk();
async function uygulamaPaylas(){
  const u = location.href.split(/[?#]/)[0];
  if(navigator.share){ try{ await navigator.share({ title:_t('nefes'), url:u }); }catch(e){} return; }
  try{ await navigator.clipboard.writeText(u); toast(_t('adres_kopyalandi')); }catch(e){ prompt(_t('paylas'), u); }
}
load();
if(S){ defaults(); start(); }
else { show('setup'); if(gdAvailable()){ $('gd-setup-btn').style.display=''; loadGIS().catch(()=>{}); } $('f-quit').value = toLocal(Date.now()); }
