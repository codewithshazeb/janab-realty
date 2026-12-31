/* JANAB REALTY — cookie preferences */
(() => {
  const KEY = "janab_cookie_consent_v1";
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) { return null; } })();
  const style = document.createElement("style");
  style.textContent = `
    #jr-cookie-banner,#jr-cookie-settings{font-family:inherit;color:#2A211B}
    #jr-cookie-banner{position:fixed;z-index:99990;left:22px;right:22px;bottom:22px;max-width:780px;margin:auto;background:#F2EEE8;border:1px solid rgba(42,33,27,.16);box-shadow:0 18px 60px rgba(21,18,15,.24);padding:25px 27px;border-radius:3px;display:none}
    #jr-cookie-banner.jr-show{display:block;animation:jrCookieIn .28s ease-out}
    #jr-cookie-banner .jr-kicker,#jr-cookie-settings .jr-kicker{font-size:10px;letter-spacing:.19em;text-transform:uppercase;color:#A66D50;margin:0 0 9px}
    #jr-cookie-banner h2,#jr-cookie-settings h2{font-family:inherit;font-size:clamp(20px,3vw,25px);font-weight:500;line-height:1.2;margin:0 0 9px;color:#2A211B}
    #jr-cookie-banner p,#jr-cookie-settings p{font-size:13px;line-height:1.65;color:#6F6258;margin:0}
    #jr-cookie-banner a{color:#9C6248;text-decoration:underline;text-underline-offset:3px}
    .jr-cookie-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:19px}
    .jr-cookie-btn{appearance:none;border:1px solid #2A211B;background:transparent;color:#2A211B;padding:11px 17px;font:inherit;font-size:11px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.2s}
    .jr-cookie-btn:hover{background:#E6D8CB}
    .jr-cookie-btn.jr-primary{background:#2A211B;color:#F2EEE8}
    .jr-cookie-btn.jr-primary:hover{background:#A66D50;border-color:#A66D50}
    #jr-cookie-settings{position:fixed;z-index:99989;right:18px;bottom:16px;border:1px solid rgba(42,33,27,.24);background:#F2EEE8;color:#2A211B;padding:9px 13px;font:inherit;font-size:10px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 5px 22px rgba(21,18,15,.12);display:none}
    #jr-cookie-settings.jr-show{display:block}
    #jr-cookie-modal{position:fixed;inset:0;z-index:100000;background:rgba(21,18,15,.62);display:none;align-items:center;justify-content:center;padding:18px}
    #jr-cookie-modal.jr-show{display:flex}
    #jr-cookie-modal .jr-panel{width:min(100%,490px);background:#F2EEE8;border:1px solid rgba(42,33,27,.18);padding:27px;box-shadow:0 22px 70px rgba(0,0,0,.3)}
    .jr-cookie-choice{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:15px 0;border-bottom:1px solid rgba(42,33,27,.13)}
    .jr-cookie-choice strong{display:block;font-size:13px;font-weight:600;color:#2A211B;margin-bottom:4px}
    .jr-cookie-choice small{display:block;font-size:11px;line-height:1.5;color:#7B6D62}
    .jr-cookie-choice input{width:18px;height:18px;accent-color:#A66D50}
    .jr-cookie-note{font-size:11px!important;margin-top:14px!important}
    @keyframes jrCookieIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @media(max-width:600px){#jr-cookie-banner{left:12px;right:12px;bottom:12px;padding:20px 18px}.jr-cookie-actions{display:grid;grid-template-columns:1fr 1fr}.jr-cookie-btn{padding:12px 8px;font-size:10px}.jr-cookie-btn.jr-primary{grid-column:1/-1;grid-row:1}}
    @media(prefers-reduced-motion:reduce){#jr-cookie-banner.jr-show{animation:none}}
  `;
  document.head.appendChild(style);

  const banner = document.createElement("section");
  banner.id = "jr-cookie-banner";
  banner.setAttribute("role","dialog");
  banner.setAttribute("aria-label","Cookie consent");
  banner.setAttribute("aria-live","polite");
  banner.innerHTML = `
    <div class="jr-kicker">JANAB REALTY · Your privacy</div>
    <h2>We value your privacy.</h2>
    <p>We use essential cookies to keep the website working. With your permission, optional analytics cookies may help us understand how visitors use JANAB REALTY. You can accept, reject or customise your choice at any time.</p>
    <div class="jr-cookie-actions">
      <button class="jr-cookie-btn" type="button" data-jr-action="reject">Reject All</button>
      <button class="jr-cookie-btn" type="button" data-jr-action="settings">Cookie Settings</button>
      <button class="jr-cookie-btn jr-primary" type="button" data-jr-action="accept">Accept All</button>
    </div>`;
  document.body.appendChild(banner);

  const reopen = document.createElement("button");
  reopen.id = "jr-cookie-settings";
  reopen.type = "button";
  reopen.textContent = "Cookie preferences";
  reopen.setAttribute("aria-label","Open cookie preferences");
  document.body.appendChild(reopen);

  const modal = document.createElement("div");
  modal.id = "jr-cookie-modal";
  modal.innerHTML = `
    <div class="jr-panel" role="dialog" aria-modal="true" aria-labelledby="jr-cookie-title">
      <div class="jr-kicker">JANAB REALTY · Privacy controls</div>
      <h2 id="jr-cookie-title">Cookie preferences</h2>
      <p>Choose which optional cookies you allow. Essential cookies are always on because they support core website features such as secure sign-in.</p>
      <div class="jr-cookie-choice"><div><strong>Essential cookies</strong><small>Required for security and core website functions.</small></div><input type="checkbox" checked disabled aria-label="Essential cookies always active"></div>
      <div class="jr-cookie-choice"><div><strong>Analytics cookies</strong><small>Optional measurement to understand visits and page usage. Analytics is not connected yet; this choice will be saved for when it is configured.</small></div><input id="jr-analytics-choice" type="checkbox" aria-label="Allow analytics cookies"></div>
      <p class="jr-cookie-note">Your choice is stored on this device. You can change it any time using Cookie Preferences.</p>
      <div class="jr-cookie-actions"><button class="jr-cookie-btn" type="button" data-jr-action="close">Cancel</button><button class="jr-cookie-btn jr-primary" type="button" data-jr-action="save">Save my choices</button></div>
    </div>`;
  document.body.appendChild(modal);

  const showBanner = () => { banner.classList.add("jr-show"); reopen.classList.remove("jr-show"); };
  const hideBanner = () => { banner.classList.remove("jr-show"); reopen.classList.add("jr-show"); };
  const openSettings = () => {
    const current = readConsent();
    document.getElementById("jr-analytics-choice").checked = !!(current && current.analytics);
    modal.classList.add("jr-show");
  };
  const closeSettings = () => modal.classList.remove("jr-show");
  function readConsent(){ try{return JSON.parse(localStorage.getItem(KEY)||"null");}catch(_){return null;} }
  function saveConsent(analytics,choice){
    const record={necessary:true,analytics:!!analytics,choice,updatedAt:new Date().toISOString(),version:1};
    try{localStorage.setItem(KEY,JSON.stringify(record));}catch(_){}
    document.dispatchEvent(new CustomEvent("janab:cookie-consent-updated",{detail:record}));
    hideBanner();closeSettings();
  }
  banner.addEventListener("click",e=>{
    const action=e.target.closest("[data-jr-action]")?.dataset.jrAction;
    if(action==="accept")saveConsent(true,"accepted");
    if(action==="reject")saveConsent(false,"rejected");
    if(action==="settings")openSettings();
  });
  modal.addEventListener("click",e=>{
    if(e.target===modal){closeSettings();return;}
    const action=e.target.closest("[data-jr-action]")?.dataset.jrAction;
    if(action==="close")closeSettings();
    if(action==="save")saveConsent(document.getElementById("jr-analytics-choice").checked,"custom");
  });
  reopen.addEventListener("click",openSettings);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSettings();});
  if(!saved || typeof saved.necessary!=="boolean") showBanner();
  else reopen.classList.add("jr-show");
})();
