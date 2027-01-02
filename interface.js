/* Navigasi dan ringkasan antarmuka RongsokPro. */
(() => {
  const paths={
    leaf:'M20 4c-9 0-15 3-15 10a6 6 0 0 0 6 6c7 0 10-7 9-16Z M4 21c3-7 7-10 13-13',
    'layout-dashboard':'M3 3h8v8H3z M15 3h6v5h-6z M15 12h6v9h-6z M3 15h8v6H3z',
    boxes:'M3 7l5-3 5 3-5 3z M3 7v6l5 3 5-3V7 M8 10v6 M13 13l4-2 5 3-5 3z M13 13v6l4 3 5-3v-5 M17 17v5',
    tags:'M3 4h8l9 9-8 8-9-9z M7.5 8h.1 M15 3l7 7',
    'arrow-left-right':'M3 7h17l-4-4 M20 7l-4 4 M21 17H4l4-4 M4 17l4 4',
    users:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8',
    recycle:'M7 8l4-6 4 6 M11 2v5 M18 9l4 7-3 3h-5 M22 16l-5-1 M10 19H4l-2-4 3-5 M4 19l3-4',
    handshake:'M2 12l5-7 5 2 4-2 6 7-4 5-4 3-7-3z M7 13l4-5 3 2-3 4 6 4',
    map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',
    truck:'M2 6h13v11H2z M15 10h4l3 4v3h-7 M6 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M18 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
    wallet:'M3 6h16a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2V6z M3 7l14-4 2 3 M16 12h5v4h-5z',
    plug:'M8 3v5 M16 3v5 M5 8h14v3a7 7 0 0 1-14 0z M12 18v4',
    package:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7 4l10 6',
    landmark:'M3 9l9-6 9 6z M5 11v7 M10 11v7 M14 11v7 M19 11v7 M3 21h18',
    'hand-coins':'M3 16h4l4 4 9-4 M3 12h6l5 3h4 M15 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    'scan-line':'M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M3 12h18',
    banknote:'M2 5h20v14H2z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M5 12h1 M18 12h1',
    'file-text':'M5 2h10l5 5v15H5z M14 2v6h6 M8 12h9 M8 16h9',
    'chart-column':'M3 21h18 M6 17v-6 M12 17V4 M18 17V8',
    settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M10 2h4l1 3 3 1 3 2-1 4 1 4-3 2-3 1-1 3h-4l-1-3-3-1-3-2 1-4-1-4 3-2 3-1z',
    menu:'M3 6h18 M3 12h18 M3 18h18',close:'M5 5l14 14 M19 5L5 19',
    search:'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M15 15l6 6',
    sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2',
    moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
    plus:'M12 4v16 M4 12h16',up:'M5 19L19 5 M8 5h11v11',down:'M5 5l14 14 M8 19h11V8',
    more:'M4 12h.1 M12 12h.1 M20 12h.1',check:'M4 12l5 5L20 6'
  };
  const icon=n=>`<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]||paths['file-text']}"/></svg>`;
  const groups=[
    ['Utama',['dash','opStock','opCatalog','opLedger','opPeople','opPayments']],
    ['Operasional',['sampah','mitra','lahan','armada']],
    ['Keuangan',['petty','beban','aset','utang','dokumen','lap']],
    ['Kepegawaian',['kasbon','absensi','gaji']],
    ['Sistem',['set']]
  ];
  const side=$('side'), nav=$('nav'), main=document.querySelector('main'), header=main.querySelector('header'), status=$('stat');
  const backdrop=document.createElement('button');
  backdrop.className='drawer-backdrop';backdrop.setAttribute('aria-label','Tutup menu');document.body.append(backdrop);
  let drawer=false, query='';
  const mobile=matchMedia('(max-width: 900px)');
  function syncDrawer(){
    side.inert=mobile.matches&&!drawer;
    if(side.inert)side.setAttribute('aria-hidden','true');else side.removeAttribute('aria-hidden');
  }
  const item=p=>P.find(x=>x[0]===p);
  const link=(p,compact=false)=>{
    const x=item(p);if(!x)return '';
    return `<button type="button" class="${compact?'mobile-link':'side-link'} ${page===p?'active':''}" data-page="${p}" ${page===p?'aria-current="page"':''}>${icon(x[2])}<span>${esc(x[1])}</span></button>`;
  };
  function closeDrawer(){
    if(!drawer)return;
    drawer=false;document.body.classList.remove('drawer-open');
    syncDrawer();
    $('menu-toggle')?.setAttribute('aria-expanded','false');
    $('menu-toggle')?.focus();
  }
  function openDrawer(){
    drawer=true;document.body.classList.add('drawer-open');
    syncDrawer();
    $('menu-toggle')?.setAttribute('aria-expanded','true');
    side.querySelector('.drawer-close')?.focus();
  }
  backdrop.onclick=closeDrawer;
  function navContent(){
    side.innerHTML=`<div class="side-brand"><div class="brand-mark">${icon('leaf')}</div><div><strong>RongsokPro</strong><small>Manajemen usaha</small></div><button class="drawer-close" aria-label="Tutup menu">${icon('close')}</button></div>
      <label class="menu-search">${icon('search')}<input type="search" placeholder="Cari menu" aria-label="Cari menu" value="${esc(query)}"></label>
      <div class="side-groups"></div>
      <div class="side-foot"><span class="storage-dot"></span><div><strong>Perangkat ini</strong><span class="side-status"></span></div><button class="logout-btn" title="Keluar" aria-label="Keluar">↪</button></div>`;
    side.querySelector('.side-status').textContent=navigator.onLine?'Penyimpanan lokal · Online':'Penyimpanan lokal · Offline';
    side.querySelector('.drawer-close').onclick=closeDrawer;
    side.querySelector('.logout-btn').onclick=logout;
    side.querySelector('input').oninput=e=>{query=e.target.value;drawGroups()};
    drawGroups();
    nav.innerHTML=['dash','opStock','opLedger','opPeople'].map(p=>link(p,true)).join('')+
      `<button type="button" class="mobile-link ${!['dash','opStock','opLedger','opPeople'].includes(page)?'active':''}" id="more-menu" aria-label="Buka semua menu" aria-expanded="${drawer}">${icon('more')}<span>Menu</span></button>`;
    $('more-menu').onclick=openDrawer;
  }
  function drawGroups(){
    const q=query.trim().toLocaleLowerCase('id');
    side.querySelector('.side-groups').innerHTML=groups.map(([label,ids])=>{
      const matches=ids.filter(p=>item(p)&&item(p)[1].toLocaleLowerCase('id').includes(q));
      return matches.length?`<div class="side-group"><div class="group-label">${label}</div>${matches.map(p=>link(p)).join('')}</div>`:'';
    }).join('')||'<p class="no-menu">Menu tidak ditemukan.</p>';
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-page]');if(!b)return;
    query='';closeDrawer();go(b.dataset.page);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&drawer)closeDrawer();
    if(e.key==='Tab'&&drawer){
      const focus=[...side.querySelectorAll('button,input')].filter(x=>x.offsetParent!==null);
      if(e.shiftKey&&document.activeElement===focus[0]){e.preventDefault();focus.at(-1).focus()}
      else if(!e.shiftKey&&document.activeElement===focus.at(-1)){e.preventDefault();focus[0].focus()}
    }
  });
  ['online','offline'].forEach(event=>window.addEventListener(event,()=>{
    const label=side.querySelector('.side-status');
    if(label)label.textContent=navigator.onLine?'Penyimpanan lokal · Online':'Penyimpanan lokal · Offline';
  }));
  mobile.addEventListener('change',()=>{if(!mobile.matches)closeDrawer();syncDrawer()});
  syncDrawer();
  const heading=header.firstElementChild;
  heading.insertAdjacentHTML('afterbegin','<div class="breadcrumb" id="breadcrumb"></div>');
  header.insertAdjacentHTML('afterbegin',`<button id="menu-toggle" aria-label="Buka menu" aria-expanded="false">${icon('menu')}</button>`);
  $('menu-toggle').onclick=openDrawer;
  const theme=$('theme');
  function themeLabel(){
    const dark=document.documentElement.dataset.theme==='dark';
    theme.innerHTML=icon(dark?'sun':'moon')+`<span>${dark?'Tema terang':'Tema gelap'}</span>`;
    theme.setAttribute('aria-label',dark?'Gunakan tema terang':'Gunakan tema gelap');
  }
  function dashboard(){
    const view=$('view');
    const [incoming,outgoing,net]=sum(arus());
    const balance=(+set.saldo||0)+net;
    const paid=i=>db.opPayments.filter(p=>String(p.ref)===String(i)).reduce((n,p)=>n+(+p.nominal||0),0);
    const amount=r=>['Pembelian','Penjualan','Stok masuk','Stok keluar'].includes(r.jenis)?Math.round((+r.qty||0)*(+r.harga||0)):(+r.harga||0);
    const due=t=>db.opLedger.filter(r=>t.includes(r.jenis)).reduce((n,r)=>n+Math.max(0,amount(r)-paid(r.id)),0);
    const stock=db.opCatalog.filter(b=>db.opLedger.some(r=>String(r.barang)===String(b.id))).length;
    const metric=(label,value,ic,style)=>`<div class="metric-card"><div class="metric-icon ${style}">${icon(ic)}</div><div><span>${label}</span><strong>${value}</strong></div></div>`;
    const quick=(p,label,ic)=>`<button class="quick-link" data-page="${p}"><span class="quick-icon">${icon(ic)}</span>${label}<span class="quick-arrow">→</span></button>`;
    const recent=[...db.opLedger].sort((a,b)=>String(b.tgl).localeCompare(String(a.tgl))||(+b.seq||0)-(+a.seq||0)).slice(0,5);
    const dateLabel=d=>{const x=new Date(d+'T12:00:00');return Number.isNaN(+x)?esc(d):x.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
    view.innerHTML=`<section class="overview-hero"><div class="hero-main"><div class="hero-label"><span class="hero-dot"></span> Ringkasan kas</div><div class="hero-balance">${rp(balance)}</div><div class="hero-caption">Saldo tercatat termasuk saldo awal</div></div>
      <div class="hero-flows"><div><span>${icon('down')} Pemasukan</span><strong>${rp(incoming)}</strong></div><div><span>${icon('up')} Pengeluaran</span><strong>${rp(outgoing)}</strong></div></div></section>
      <section class="dash-section"><div class="section-heading"><div><h2>Ringkasan operasional</h2><p>Pantau stok dan kewajiban usaha.</p></div></div>
      <div class="metric-grid">${metric('Barang dengan riwayat stok',stock+' / '+db.opCatalog.length,'boxes','mint')}${metric('Piutang transaksi',rp(due(['Penjualan','Jasa angkut'])),'down','blue')}${metric('Utang transaksi',rp(due(['Pembelian','Biaya pengolahan'])),'up','amber')}</div></section>
      <section class="dash-section"><div class="section-heading"><div><h2>Akses cepat</h2><p>Buka pekerjaan yang sering digunakan.</p></div></div>
      <div class="quick-grid">${quick('opLedger','Transaksi','arrow-left-right')}${quick('opStock','Persediaan','boxes')}${quick('opCatalog','Katalog harga','tags')}${quick('opPeople','Pemulung & mitra','users')}</div></section>
      <div class="dashboard-lower"><section class="dash-panel recent-panel"><div class="section-heading"><div><h2>Transaksi terbaru</h2><p>5 pencatatan terakhir.</p></div><button class="text-link" data-page="opLedger">Lihat semua →</button></div>
      ${recent.length?`<div class="recent-list">${recent.map(r=>{const b=db.opCatalog.find(x=>String(x.id)===String(r.barang));return `<div class="recent-row"><div><strong>${esc(b?.nama||r.jenis)}</strong><small>${dateLabel(r.tgl)} · ${esc(r.jenis)}</small></div><b>${rp(amount(r))}</b></div>`}).join('')}</div>`:'<div class="empty-state"><span class="empty-icon">'+icon('arrow-left-right')+'</span><strong>Belum ada transaksi</strong><p>Catat pembelian atau penjualan pertama untuk mulai memantau usaha.</p><button class="p" data-page="opLedger">Buka transaksi</button></div>'}</section>
      <section class="dash-panel chart-panel"><div class="section-heading"><div><h2>Arus kas</h2><p>Ringkasan grafik keuangan.</p></div></div><div class="chart-content"></div></section></div>`;
    charts.forEach(c=>c.destroy());charts=[];
    const months=Array.from({length:6},(_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-5+i);return {key:iso(d).slice(0,7),label:d.toLocaleDateString('id-ID',{month:'short'})}});
    const cash=arus();
    months.forEach(m=>{m.in=0;m.out=0;cash.filter(x=>String(x.tgl).startsWith(m.key)).forEach(x=>{if(x.masuk)m.in+=x.n;else m.out+=x.n})});
    const max=Math.max(1,...months.flatMap(m=>[m.in,m.out]));
    view.querySelector('.chart-content').innerHTML=`<div class="cash-chart" role="img" aria-label="Arus kas enam bulan terakhir. ${esc(months.map(m=>m.label+': masuk '+rp(m.in)+', keluar '+rp(m.out)).join('; '))}">
      ${months.map(m=>`<div class="chart-month"><div class="chart-bars"><i class="bar-in" style="height:${m.in/max*100}%" title="Masuk ${rp(m.in)}"></i><i class="bar-out" style="height:${m.out/max*100}%" title="Keluar ${rp(m.out)}"></i></div><span>${esc(m.label)}</span></div>`).join('')}</div>
      <div class="chart-legend"><span><i class="bar-in"></i>Pemasukan</span><span><i class="bar-out"></i>Pengeluaran</span></div>
      ${max===1?'<p class="chart-help">Belum ada arus kas dalam enam bulan terakhir.</p>':''}`;
  }
  const previousRender=render;
  dash=function(v){v.innerHTML=''};
  render=function(){
    const scroll=side.querySelector('.side-groups')?.scrollTop||0;
    previousRender();
    const group=groups.find(([,ids])=>ids.includes(page));
    $('breadcrumb').textContent=(group?.[0]||'RongsokPro')+' / '+(item(page)?.[1]||'');
    navContent();themeLabel();
    side.querySelector('.side-groups').scrollTop=scroll;
    if(page==='dash')dashboard();
  };
  render();
})();
