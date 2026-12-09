(()=>{
'use strict';
const panel=document.getElementById('cod'), lock=document.getElementById('lockScreen');
const input=document.getElementById('password'), msg=document.getElementById('lockMsg');

// Firebase live site settings (Realtime Database)
const firebaseConfig = {
  "apiKey": "AIzaSyB-FPxMCOxZZuRHpbe9iRjxe42eIMca2fY",
  "authDomain": "trx-owner.firebaseapp.com",
  "databaseURL": "https://trx-owner-default-rtdb.firebaseio.com",
  "projectId": "trx-owner",
  "storageBucket": "trx-owner.firebasestorage.app",
  "messagingSenderId": "1084068418819",
  "appId": "1:1084068418819:web:8ec3685758413394864536",
  "measurementId": "G-NH3DH44M2B"
};
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const settingsRef = firebase.database().ref('siteConfig');
const applySiteSettings = (config) => {
  if (!config) return;
  const siteTitle = typeof config.siteTitle === 'string' && config.siteTitle.trim()
    ? config.siteTitle.trim() : 'TRX OWNER SHIHAB';
  document.title = siteTitle;
  const brand = document.querySelector('.brand');
  if (brand) {
    brand.textContent = siteTitle;
    brand.style.whiteSpace = 'normal';
    brand.style.fontSize = siteTitle.length > 19 ? '13px' : '';
  }
  if (typeof config.telegramUrl === 'string' && config.telegramUrl.trim()) {
    document.querySelectorAll('.ftr a, .lock-links a').forEach(a => {
      a.href = config.telegramUrl.trim();
    });
  }
  if (typeof config.backgroundUrl === 'string' && /^https?:\/\//i.test(config.backgroundUrl.trim())) {
    const frame = document.getElementById('site-frame');
    if (frame && frame.src !== config.backgroundUrl.trim()) frame.src = config.backgroundUrl.trim();
  }
  const maintenance = config.maintenanceMode === true;
  const maintenanceScreen = document.getElementById('maintenanceScreen');
  const maintenanceText = document.getElementById('maintenanceText');
  if (maintenanceScreen) {
    maintenanceText.textContent = config.maintenanceMessage || 'Website is temporarily under maintenance. Please visit again later.';
    maintenanceScreen.style.display = maintenance ? 'flex' : 'none';
  }
  const panel = document.getElementById('cod');
  if (panel) panel.style.display = config.panelEnabled === false ? 'none' : '';
};
settingsRef.on('value', snapshot => applySiteSettings(snapshot.val()), error => {
  console.error('Firebase site settings listener error:', error);
});

const unlock=async()=>{
  const password=input.value;
  if(!password){msg.textContent='❌ পাসওয়ার্ড লিখুন';return;}
  const button=document.getElementById('unlockBtn');
  button.disabled=true; msg.textContent='যাচাই হচ্ছে…';
  try{
    const response=await fetch('/api/vip-login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});
    const result=await response.json();
    if(!response.ok || !result.ok){msg.textContent=result.message||'❌ WRONG PASSWORD';input.select();return;}
    lock.style.display='none';msg.textContent='';
  }catch(e){msg.textContent='সার্ভার সংযোগ হয়নি। পরে চেষ্টা করুন।';}
  finally{button.disabled=false;}
};
document.getElementById('unlockBtn').addEventListener('click',unlock);
input.addEventListener('keydown',e=>{if(e.key==='Enter')unlock();});
document.getElementById('minBtn').addEventListener('click',()=>panel.classList.add('mini'));
document.getElementById('bubIcon').addEventListener('click',()=>panel.classList.remove('mini'));
let drag=false,sx=0,sy=0,left=10,top=12;
panel.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,input')||panel.classList.contains('mini'))return;drag=true;const r=panel.getBoundingClientRect();sx=e.clientX-r.left;sy=e.clientY-r.top;panel.setPointerCapture(e.pointerId);});
panel.addEventListener('pointermove',e=>{if(!drag)return;left=Math.max(0,Math.min(innerWidth-panel.offsetWidth,e.clientX-sx));top=Math.max(0,Math.min(innerHeight-panel.offsetHeight,e.clientY-sy));panel.style.left=left+'px';panel.style.top=top+'px';});
panel.addEventListener('pointerup',()=>drag=false);panel.addEventListener('pointercancel',()=>drag=false);
const nums=[6,4,4,7,8,5,4,0,7,0], rb=document.getElementById('rb');
function render(){rb.innerHTML='';nums.slice(0,10).forEach(n=>{const el=document.createElement('span');el.className='num';el.textContent=n;rb.appendChild(el);});}
function getPeriod(d){const y=d.getUTCFullYear(),m=String(d.getUTCMonth()+1).padStart(2,'0'),day=String(d.getUTCDate()).padStart(2,'0');const mins=d.getUTCHours()*60+d.getUTCMinutes();return `${y}${m}${day}1000${String(mins*2+Math.floor(d.getUTCSeconds()/30)).padStart(4,'0')}`;}
let last='';
function update(){const now=new Date(),sec=now.getUTCSeconds()%30,remain=30-sec;document.getElementById('sec').textContent=remain+'s';document.getElementById('pg').style.strokeDashoffset=(169.64*(1-remain/30)).toFixed(2);const period=getPeriod(now);document.getElementById('periodDisplay').textContent='PERIOD: '+period;if(period!==last){last=period;const n=Math.floor(Math.random()*10),big=n>=5;document.getElementById('signalValue').textContent=n;document.getElementById('wrapB').className=big?'wrapB on':'wrapB off';document.getElementById('wrapS').className=big?'wrapS off':'wrapS on';document.getElementById('pillB').textContent=big?'✔ PREDICTED':'✖ WAIT';document.getElementById('pillS').textContent=big?'✖ WAIT':'✔ PREDICTED';nums.unshift(n);nums.length=10;render();}}
render();update();setInterval(update,250);
})();
