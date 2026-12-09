/* Shared phone-app kit: rest timer with sound, exercise demo sheet, Ask Claude panel. */
(function(){
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/kit\.js.*$/,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
#kit-timer{position:fixed;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom));z-index:20;display:none;padding:0 10px 8px}
#kit-timer.on{display:block}
#kit-timer .in{max-width:740px;margin:0 auto;background:#17191c;color:#fff;border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.35);overflow:hidden}
#kit-timer .row{display:flex;align-items:center;gap:10px;padding:10px 12px}
#kit-timer .l{flex:1 1 auto;display:grid;line-height:1.15}
#kit-timer .l small{font-size:12px;color:#b9bbbf}
#kit-timer .l b{font:700 38px "Barlow Condensed",Inter,sans-serif;font-variant-numeric:tabular-nums}
#kit-timer button{background:#2a2d32;color:#fff;border:0;border-radius:10px;min-width:48px;height:44px;font:600 14px Inter,sans-serif;cursor:pointer;padding:0 10px}
#kit-timer .p{height:5px;background:#2a2d32}#kit-timer .p span{display:block;height:100%;background:var(--acc,#ff4a1c);transition:width .25s linear}
#kit-timer.go .in{background:var(--ok,#1f9d55)}#kit-timer.go .p span{background:#fff}#kit-timer.go button{background:rgba(0,0,0,.2)}
body.kt-on{padding-bottom:calc(160px + env(safe-area-inset-bottom))}
.kit-sheet{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}
.kit-sheet .pane{background:var(--bg,#fff);color:var(--ink,#111);width:100%;max-width:760px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom))}
.kit-sheet .kit-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
.kit-sheet .kit-top h3{margin:0;font:700 24px "Barlow Condensed",Inter,sans-serif}
.kit-sheet .x{background:var(--card,#eee);border:0;border-radius:10px;min-width:44px;height:44px;font-size:20px;cursor:pointer;color:inherit}
.kit-fig{position:relative;background:#fff;border-radius:14px;aspect-ratio:4/3;overflow:hidden;border:1px solid var(--line,#ddd)}
.kit-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:8px}
.kit-fig img.b{animation:kitfade 2.6s ease-in-out infinite}
@keyframes kitfade{0%,30%{opacity:0}50%,80%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.kit-fig img.b{animation:none;opacity:0}}
.kit-fig .tag{position:absolute;left:8px;bottom:6px;font:600 11px Inter,sans-serif;color:#555;background:rgba(255,255,255,.85);border-radius:6px;padding:2px 6px}
.kit-cr{font-size:11px;color:var(--mute,#777);margin-top:6px}.kit-cr a{color:inherit}
.kit-vid{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;min-height:48px;border-radius:12px;background:#e62117;color:#fff;font-weight:700;text-decoration:none}
.kit-how{display:inline-flex;align-items:center;gap:6px;border:2px solid var(--line,#ddd);background:var(--bg,#fff);color:inherit;border-radius:999px;min-height:36px;padding:2px 12px;font:600 13px Inter,sans-serif;cursor:pointer;margin:4px 0}
.kit-how::before{content:"▶";font-size:10px}
#kit-fab{position:fixed;right:12px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:15;border:2px solid rgba(255,255,255,.15);border-radius:999px;height:46px;padding:0 14px;background:var(--band,#17191c);color:#fff;font:700 15px Inter,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.3);cursor:pointer}
#kit-fab span{color:var(--acc,#ff4a1c);margin-right:6px}
body.kt-on #kit-fab,body:has(.kit-sheet) #kit-fab{display:none}
.kit-chat{display:grid;gap:8px;margin:8px 0}
.kit-msg{border-radius:14px;padding:10px 12px;font-size:15px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.kit-msg.u{background:var(--card,#eee);justify-self:end;max-width:88%}
.kit-msg.a{border:2px solid var(--line,#ddd)}
.kit-ta{width:100%;min-height:84px;border:2px solid var(--line,#ddd);border-radius:12px;background:var(--bg,#fff);color:inherit;padding:10px;font:16px Inter,sans-serif}
.kit-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.kit-btn{background:var(--acc,#ff4a1c);color:#fff;border:0;border-radius:12px;min-height:44px;padding:8px 14px;font:700 15px Inter,sans-serif;cursor:pointer}
.kit-btn.g{background:transparent;color:inherit;border:2px solid var(--line,#ddd)}
.kit-ok{border-left:6px solid var(--ok,#1f9d55);background:var(--card,#eee);border-radius:10px;padding:10px;margin:8px 0;font-size:14px}
.kit-err{border-left:6px solid #d62f2f;background:var(--card,#eee);border-radius:10px;padding:10px;margin:8px 0;font-size:14px}
.kit-sm{font-size:13px;color:var(--mute,#777)}
.kit-in{width:100%;height:44px;border:2px solid var(--line,#ddd);border-radius:10px;background:var(--bg,#fff);color:inherit;padding:0 10px;font:15px Inter,sans-serif}
.kit-sugg{display:flex;gap:6px;flex-wrap:wrap}.kit-sugg button{border:1px solid var(--line,#ddd);background:var(--card,#eee);color:inherit;border-radius:999px;padding:6px 10px;font:13px Inter,sans-serif;cursor:pointer;min-height:36px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- sound + wake ---------- */
let ac=null,wl=null;
function unlock(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0.0001;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+0.02)}catch(e){}}
function beep(n){if(!ac)return;try{if(ac.state==='suspended')ac.resume();const t0=ac.currentTime+0.05;for(let i=0;i<n;i++){const t=t0+i*0.34,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=i===n-1?1320:880;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.6,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+(i===n-1?0.45:0.24));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+0.5)}}catch(e){}}
async function wake(on){try{if(on&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){await wl.release();wl=null}}catch(e){}}

/* ---------- rest timer ---------- */
let T=null,hideT=null;
function parseRest(s){if(typeof s==='number')return s;s=String(s||'');const m=s.match(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*(min|s)/);if(!m)return 0;const a=+m[1],b=m[2]?+m[2]:a,v=(a+b)/2;return Math.round(m[3]==='min'?v*60:v)}
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function bar(){let b=document.getElementById('kit-timer');if(!b){b=document.createElement('div');b.id='kit-timer';b.setAttribute('role','timer');b.setAttribute('aria-live','polite');document.body.appendChild(b);b.addEventListener('click',e=>{const k=e.target.closest('[data-kt]');if(!k||!T)return;const v=k.dataset.kt;if(v==='x'||v==='ok'){stop();return}T.end+=(+v)*1000;T.total=Math.max(T.total+(+v),1);if(T.end<Date.now()+1000)T.end=Date.now()+1000;tick(true)})}return b}
function start(sec,label,next){
  unlock();sec=Math.max(5,Math.round(sec));clearTimeout(hideT);
  T={end:Date.now()+sec*1000,total:sec,label:label||'Rest',next:next||'',done:false};
  wake(true);document.body.classList.add('kt-on');tick(true);
}
function stop(){T=null;clearTimeout(hideT);const b=bar();b.className='';document.body.classList.remove('kt-on');wake(false)}
function tick(force){
  if(!T)return;const b=bar(),left=Math.max(0,Math.ceil((T.end-Date.now())/1000));
  if(left<=0&&!T.done){T.done=true;beep(3);try{navigator.vibrate&&navigator.vibrate([300,120,300,120,300])}catch(e){}wake(false);hideT=setTimeout(stop,12000);force=true}
  if(T.done){if(force)b.innerHTML=`<div class="in"><div class="row"><div class="l"><small>Rest over</small><b>Go!</b><small>${esc(T.next||T.label)}</small></div><button data-kt="ok">OK</button></div><div class="p"><span style="width:100%"></span></div></div>`;b.className='on go';return}
  const pct=100-left/T.total*100;
  if(force||!b.querySelector('b')){b.innerHTML=`<div class="in"><div class="row"><div class="l"><small>${esc(T.label)}</small><b>${mmss(left)}</b><small>${esc(T.next)}</small></div><button data-kt="-15" aria-label="15 seconds less">−15</button><button data-kt="15" aria-label="15 seconds more">+15</button><button data-kt="x">Skip</button></div><div class="p"><span style="width:${pct}%"></span></div></div>`}
  else{b.querySelector('b').textContent=mmss(left);b.querySelector('.p span').style.width=pct+'%'}
  b.className='on';
}
setInterval(()=>tick(false),250);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(ac&&ac.state==='suspended')ac.resume();if(T&&!T.done)wake(true);tick(true)}});

/* ---------- sheets ---------- */
function sheet(html,onClose){const s=document.createElement('div');s.className='kit-sheet';s.innerHTML=`<div class="pane" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(s);document.body.style.overflow='hidden';
  const close=()=>{s.remove();document.body.style.overflow='';onClose&&onClose()};
  s.addEventListener('click',e=>{if(e.target===s||e.target.closest('.x'))close()});
  const k=e=>{if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}};document.addEventListener('keydown',k);
  const f=s.querySelector('.x');f&&f.focus();return{el:s,close}}

/* ---------- exercise demo ---------- */
function demo(e){
  const q=encodeURIComponent((e.q||e.n)+' proper form');
  const fig=e.im?`<div class="kit-fig"><img alt="Start position of ${esc(e.n)}" src="${BASE}ex/${e.im}-0.webp"><img class="b" alt="End position of ${esc(e.n)}" src="${BASE}ex/${e.im}-1.webp"><span class="tag">start ↔ finish</span></div>${e.imNote?`<p class="kit-sm" style="margin:6px 0 0">${esc(e.imNote)}</p>`:''}<div class="kit-cr">Illustration: <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener">Everkinetic</a>, CC BY-SA 4.0, resized.</div>`:`<p class="kit-sm">No drawing for this one yet; the video button shows it.</p>`;
  sheet(`<div class="kit-top"><h3>${esc(e.n)}</h3><button class="x" aria-label="Close">✕</button></div>${fig}
  ${e.tip?`<p style="margin:10px 0 0"><b>Key point:</b> ${esc(e.tip)}</p>`:''}
  ${e.how&&e.how.length?`<ol style="padding-left:20px;margin:8px 0">${e.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
  <a class="kit-vid" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">▶ Watch a video on YouTube</a>`);
}

/* ---------- Ask Claude ---------- */
let AI=null,hist=[];
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const SS=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
function fmt(t){return esc(t).replace(/```(?:json)?\n?([\s\S]*?)```/g,'<span class="kit-sm">[change code: see Apply below]</span>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
function findPatch(text){
  const blocks=[...String(text).matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map(m=>m[1]);
  const t=String(text).trim();if(!blocks.length&&t.startsWith('{'))blocks.push(t);
  if(!blocks.length){const i=t.indexOf('{"app"');if(i>=0)blocks.push(t.slice(i,t.lastIndexOf('}')+1))}
  for(const b of blocks){try{const j=JSON.parse(b.trim());if(j&&typeof j==='object')return j}catch(e){}}
  return null;
}
function prompt(q){return `${AI.intro()}\n\n${AI.schema}\n\nMy message: ${q}\n\nApp data:\n${AI.context()}`}
function aiOpen(){
  const key=LS(AI.keyName),model=LS(AI.keyName+'-model')||'claude-sonnet-5-5';
  const s=sheet(`<div class="kit-top"><h3>Ask Claude</h3><button class="x" aria-label="Close">✕</button></div>
  <p class="kit-sm" style="margin:0 0 6px">Tell Claude what changed or ask anything about the plan. Claude sees today's plan and the last week's log.</p>
  <div class="kit-sugg">${AI.ideas.map(i=>`<button data-k="idea">${esc(i)}</button>`).join('')}</div>
  <div class="kit-chat" id="kit-chat">${hist.map(m=>`<div class="kit-msg ${m.role==='user'?'u':'a'}">${m.role==='user'?esc(m.show||m.content):fmt(m.content)}</div>`).join('')}</div>
  <div id="kit-apply"></div>
  <textarea class="kit-ta" id="kit-q" placeholder="${esc(AI.ph)}"></textarea>
  <div class="kit-row">${key?'<button class="kit-btn" data-k="send">Send</button>':''}<button class="kit-btn ${key?'g':''}" data-k="open">${key?'Open in Claude app instead':'Ask in the Claude app'}</button></div>
  ${key?'':'<p class="kit-sm">This copies your message with the app data and opens Claude. When Claude replies with a code block, copy the whole reply and paste it below.</p>'}
  <details style="margin-top:10px"><summary><b>Paste Claude's reply</b></summary><textarea class="kit-ta" id="kit-paste" placeholder="Paste the reply or the code block"></textarea><div class="kit-row"><button class="kit-btn" data-k="paste">Apply changes</button></div></details>
  <details style="margin-top:10px"><summary><b>Answer here inside the app</b> ${key?'(connected)':'(optional)'}</summary>
   <p class="kit-sm">Add an Anthropic API key and Claude answers right here, and can update the log when you tap Apply. The key comes from console.anthropic.com, is billed per message on that account (separate from your Claude subscription), and is kept only on this phone. It is never put in backups.</p>
   <input class="kit-in" id="kit-key" type="password" autocomplete="off" placeholder="sk-ant-…" value="${key?'••••••••':''}"><div style="height:6px"></div>
   <input class="kit-in" id="kit-model" value="${esc(model)}" aria-label="Model name">
   <div class="kit-row"><button class="kit-btn" data-k="savekey">Save</button>${key?'<button class="kit-btn g" data-k="delkey">Remove key</button>':''}</div></details>`);
  const el=s.el,chat=el.querySelector('#kit-chat'),ap=el.querySelector('#kit-apply');
  const showPatch=(p)=>{if(!p){ap.innerHTML='';return}if(p.app&&p.app!==AI.app){ap.innerHTML=`<div class="kit-err">That code is for the other app.</div>`;return}
    const prev=AI.describe(p);ap.innerHTML=`<div class="kit-ok"><b>Claude suggests these changes:</b><br>${esc(prev)}<div class="kit-row"><button class="kit-btn" data-k="apply">Apply</button><button class="kit-btn g" data-k="noapply">Ignore</button></div></div>`;ap._p=p};
  el.addEventListener('click',async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,qEl=el.querySelector('#kit-q'),q=qEl.value.trim();
    if(k==='idea'){qEl.value=b.textContent;qEl.focus()}
    else if(k==='open'){if(!q){qEl.focus();return}const p=prompt(q);try{await navigator.clipboard.writeText(p)}catch(err){}
      window.open('https://claude.ai/new?q='+encodeURIComponent(p.slice(0,6000)),'_blank','noopener');
      ap.innerHTML=`<div class="kit-ok">Copied. If the Claude message box is empty, long-press and paste. Then paste Claude's reply under "Paste Claude's reply".</div>`;el.querySelectorAll('details')[0].open=true}
    else if(k==='send'){if(!q)return;const keyV=LS(AI.keyName);hist.push({role:'user',content:q});chat.insertAdjacentHTML('beforeend',`<div class="kit-msg u">${esc(q)}</div><div class="kit-msg a" id="kit-wait">Thinking…</div>`);qEl.value='';b.disabled=true;
      try{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':keyV,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:LS(AI.keyName+'-model')||'claude-sonnet-5-5',max_tokens:1200,system:`${AI.intro()}\n\n${AI.schema}\n\nApp data:\n${AI.context()}`,messages:hist.slice(-12).map(m=>({role:m.role,content:m.content}))})});
        const j=await r.json();if(!r.ok)throw new Error((j&&j.error&&j.error.message)||('HTTP '+r.status));
        const txt=(j.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n');hist.push({role:'assistant',content:txt});
        el.querySelector('#kit-wait').outerHTML=`<div class="kit-msg a">${fmt(txt)}</div>`;showPatch(findPatch(txt))}
      catch(err){hist.pop();el.querySelector('#kit-wait').outerHTML=`<div class="kit-err">Claude could not be reached: ${esc(err.message)}. Check the key and the internet, or use "Open in Claude app".</div>`}
      b.disabled=false;chat.lastElementChild&&chat.lastElementChild.scrollIntoView({block:'nearest'})}
    else if(k==='paste'){const t=el.querySelector('#kit-paste').value;const p=findPatch(t);if(!p){ap.innerHTML='<div class="kit-err">No change code found. Copy Claude\'s whole reply, including the part in the grey code box.</div>';return}showPatch(p);ap.scrollIntoView({block:'nearest'})}
    else if(k==='apply'){const msg=AI.apply(ap._p);ap.innerHTML=`<div class="kit-ok">✓ ${esc(msg)}</div>`;AI.after&&AI.after()}
    else if(k==='noapply'){ap.innerHTML=''}
    else if(k==='savekey'){const v=el.querySelector('#kit-key').value.trim(),m=el.querySelector('#kit-model').value.trim();if(v&&!v.startsWith('•'))SS(AI.keyName,v);if(m)SS(AI.keyName+'-model',m);s.close();aiOpen()}
    else if(k==='delkey'){SS(AI.keyName,null);s.close();aiOpen()}
  });
}
function ai(cfg){AI=cfg;let f=document.getElementById('kit-fab');if(!f){f=document.createElement('button');f.id='kit-fab';f.innerHTML='<span>✦</span>Ask';f.setAttribute('aria-label','Ask Claude');f.addEventListener('click',aiOpen);document.body.appendChild(f)}}

window.Kit={start,stop,parseRest,unlock,beep,demo,ai,sheet,findPatch,get timer(){return T}};
})();
