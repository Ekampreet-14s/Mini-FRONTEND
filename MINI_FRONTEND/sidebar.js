// Inject shared sidebar. Call: buildSidebar('active-page-href')
function buildSidebar(active){
  const nav=[
    ['weather.html','Weather',''],
    ['irrigation.html','Irrigation',''],
    ['mandi.html','Mandi Prices','<span class="badge live">LIVE</span>'],
    ['crop_analysis.html','Crop Analysis','']
  ];
  return `<aside class="sidebar">
  <div class="logo"><div class="logo-mark">Kisan AI</div><div class="logo-sub">Smart Farm OS</div></div>
  <div class="nav-section">
    <div class="nav-label">Main</div>
    <a class="nav-item${active==='dashboard.html'?' active':''}" href="dashboard.html"><span class="nav-icon"></span> Dashboard</a>
  </div>
  <div class="nav-section">
    <div class="nav-label">Tools</div>
    ${nav.map(([href,label,badge])=>`<a class="nav-item${active===href?' active':''}" href="${href}"><span class="nav-icon"></span>${label} ${badge}</a>`).join('')}
  </div>
  <div class="mt">
    <div class="mt-title">Market Trend</div>
    <div class="mt-row"><span class="mt-crop">Wheat</span><span class="mt-change up">↑ +2%</span></div>
    <hr class="mt-divider">
    <div class="mt-row"><span class="mt-crop">Rice</span><span class="mt-change up">↑ +1%</span></div>
    <hr class="mt-divider">
    <div class="mt-row"><span class="mt-crop">Sugarcane</span><span class="mt-change dn">↓ −1.6%</span></div>
    <hr class="mt-divider">
    <div class="mt-row"><span class="mt-crop">Cotton</span><span class="mt-change dn">↓ −2.3%</span></div>
  </div>
  <div class="nav-section">
    <div class="sw">
      <div class="sw-loc">Ludhiana, Punjab</div>
      <div class="sw-row"><span class="sw-temp" id="sw-t">28°</span><span class="sw-cond" id="sw-c">Sunny &amp; Clear</span></div>
      <div class="sw-meta"><span id="sw-h">62</span>% &nbsp;·&nbsp; <span id="sw-w">14</span> km/h</div>
    </div>
  </div>
  <div class="fs-brand">
    <div class="fs-brand-tag">Empowering Farmers</div>
    <div class="fs-brand-ver">Version 1.0</div>
  </div>
</aside>`;
}

function tick(){
  const t=new Date();
  const el=document.getElementById('dt');
  if(el)el.textContent=t.toLocaleDateString('en-IN',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})+' — '+t.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}
tick();setInterval(tick,1000);

Chart.defaults.color='#9ca3af';
Chart.defaults.font.size=10;
Chart.defaults.font.family="'DM Mono',monospace";
