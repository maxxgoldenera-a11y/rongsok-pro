/* Modul inventaris dan mitra. Semua data disimpan bersama backup RongsokPro. */
(() => {
  const keys = ['opCatalog','opPeople','opLedger','opPayments'];
  const id = () => crypto.randomUUID ? crypto.randomUUID() : Date.now()+'-'+Math.random().toString(36).slice(2);
  const num = x => Number(x)||0;
  const same = (a,b) => String(a)===String(b);
  const row = (k,i) => db[k].find(r=>same(r.id,i));
  const types = ['Pembelian','Penjualan','Stok masuk','Stok keluar','Jasa angkut','Biaya pengolahan'];
  const stockType = t => ['Pembelian','Penjualan','Stok masuk','Stok keluar'].includes(t);
  const sign = t => ['Pembelian','Stok masuk'].includes(t)?1:['Penjualan','Stok keluar'].includes(t)?-1:0;
  const cashSign = t => ['Penjualan','Jasa angkut'].includes(t)?1:['Pembelian','Biaya pengolahan'].includes(t)?-1:0;
  const peopleTypes = ['Pemulung','Pengepul','Pemasok','Pembeli','Mitra jasa','Lainnya'];
  const units = ['kg','unit','ton','liter','m3','karung'];
  const categoryNames = RONGSOK_SEED.map(x=>x[0]);
  const titleMap = {opCatalog:'Katalog & harga',opPeople:'Pemulung & mitra',opLedger:'Transaksi rongsok',opStock:'Stok & persediaan',opPayments:'Pembayaran transaksi'};
  keys.forEach(k=>{if(!Array.isArray(db[k]))db[k]=[]});
  if(!db.opSeeded){
    if(!db.opCatalog.length) RONGSOK_SEED.forEach(([kategori,satuan,items])=>items.forEach(([nama,beli,jual])=>
      db.opCatalog.push({id:id(),nama,kategori,satuan,beli,jual,catatan:'Harga contoh, silakan diperbarui',updated:iso()})));
    db.opSeeded=true;
    save();
  }
  if(!db.opLegacyPartnersImported){
    for(const m of db.mitra||[]){
      if(m.nama&&!db.opPeople.some(p=>p.nama.toLowerCase()===String(m.nama).toLowerCase()))
        db.opPeople.push({id:id(),nama:m.nama,jenis:'Lainnya',telp:m.pic||'',alamat:m.alamat||'',catatan:'Diambil dari daftar mitra lama'});
    }
    db.opLegacyPartnersImported=true;save();
  }
  const pages = [
    ['opStock','Stok & Persediaan','boxes','opStock'],
    ['opCatalog','Katalog & Harga','tags','opCatalog'],
    ['opLedger','Transaksi Rongsok','arrow-left-right','opLedger'],
    ['opPeople','Pemulung & Mitra','users','opPeople'],
    ['opPayments','Pembayaran','wallet','opPayments']
  ];
  P.splice(1,0,...pages);
  const itemName = i => row('opCatalog',i)?.nama||'Barang dihapus';
  const personName = i => row('opPeople',i)?.nama||'Umum';
  const ledger = i => row('opLedger',i);
  const paid = i => db.opPayments.filter(p=>same(p.ref,i)).reduce((s,p)=>s+num(p.nominal),0);
  const total = r => stockType(r.jenis)?Math.round(num(r.qty)*num(r.harga)):Math.round(num(r.harga));
  const stock = (i,entries=db.opLedger) => Math.round(entries.filter(r=>same(r.barang,i)).reduce((s,r)=>s+sign(r.jenis)*num(r.qty),0)*1e6)/1e6;
  const fmt = n => num(n).toLocaleString('id-ID',{maximumFractionDigits:6});
  const button = (action,label,k='',i='',cl='') => `<button class="${cl}" data-op="${action}" data-k="${esc(k)}" data-id="${esc(i)}">${label}</button>`;
  const options = (arr,selected) => arr.map(([v,l])=>`<option value="${esc(v)}" ${same(v,selected)?'selected':''}>${esc(l)}</option>`).join('');
  const pairs = a => a.map(x=>[x,x]);
  const select = (k,label,opts,v,required=false) => `<label>${label}<select name="${k}" ${required?'required':''}>${options(opts,v)}</select></label>`;
  const input = (k,label,v='',type='text',extra='') => `<label>${label}<input name="${k}" type="${type}" value="${esc(v)}" ${extra}></label>`;
  const catalogOptions = () => [['','Pilih barang'],...db.opCatalog.map(r=>[r.id,r.nama+' · '+r.satuan])];
  const peopleOptions = () => [['','Umum / tanpa mitra'],...db.opPeople.map(r=>[r.id,r.nama+' · '+r.jenis])];
  const ledgerOptions = (selected='') => [['','Pilih transaksi'],...db.opLedger.filter(r=>cashSign(r.jenis)&&(total(r)>paid(r.id)||same(r.id,selected))).map(r=>[r.id,r.tgl+' · '+r.jenis+' · '+String(r.kode||r.id).slice(0,8)+' · sisa '+rp(total(r)-paid(r.id))])];
  const status = r => !cashSign(r.jenis)?'Stok saja':paid(r.id)>=total(r)?'Lunas':paid(r.id)>0?'Sebagian':'Belum dibayar';
  const rowsFor = k => k==='opStock'?db.opCatalog.map(r=>({...r,stok:stock(r.id)})):db[k]||[];
  const columns = {
    opCatalog:[['Nama',r=>r.nama],['Kategori',r=>r.kategori],['Satuan',r=>r.satuan],['Harga beli',r=>rp(r.beli)],['Harga jual',r=>rp(r.jual)],['Diperbarui',r=>r.updated]],
    opStock:[['Barang',r=>r.nama],['Kategori',r=>r.kategori],['Stok',r=>fmt(r.stok)+' '+r.satuan],['Nilai estimasi beli',r=>rp(r.stok*num(r.beli))]],
    opPeople:[['Nama',r=>r.nama],['Jenis',r=>r.jenis],['Telepon',r=>r.telp],['Alamat',r=>r.alamat],['Catatan',r=>r.catatan]],
    opLedger:[['Tanggal',r=>r.tgl],['Jenis',r=>r.jenis],['Barang / jasa',r=>stockType(r.jenis)?itemName(r.barang):r.catatan||r.jenis],['Mitra',r=>personName(r.mitra)],['Jumlah',r=>stockType(r.jenis)?fmt(r.qty)+' '+(row('opCatalog',r.barang)?.satuan||''):'—'],['Total',r=>rp(total(r))],['Status',r=>status(r)]],
    opPayments:[['Tanggal',r=>r.tgl],['Transaksi',r=>ledger(r.ref)?.jenis||'—'],['Mitra',r=>personName(ledger(r.ref)?.mitra)],['Nominal',r=>rp(r.nominal)],['Metode',r=>r.metode]]
  };
  const filters = {opCatalog:categoryNames,opStock:categoryNames,opPeople:peopleTypes,opLedger:types};
  const pageIndex = {};
  const pageSize = 20;
  const originalTable = table;
  table = function(k){
    if(!titleMap[k])return originalTable(k);
    const f=['opCatalog','opStock'].includes(k)?[...new Set([...categoryNames,...db.opCatalog.map(r=>r.kategori).filter(Boolean)])]:filters[k]||[];
    const notice=k==='opCatalog'?'<p class="op-note">Harga awal merupakan contoh dalam rupiah per satuan. Sesuaikan dengan harga daerah dan kualitas barang.</p>':k==='opStock'?'<p class="op-note">Stok dihitung dari seluruh transaksi masuk dan keluar. Nilai memakai harga beli katalog sebagai estimasi.</p>':k==='opLedger'?'<p class="op-note">Catat pembelian, penjualan, koreksi stok, jasa angkut, dan biaya pengolahan. Pembayaran dicatat terpisah untuk mendukung pembayaran sebagian.</p>':'';
    return `<section class="op-section" data-section="${k}"><h2>${titleMap[k]}</h2>${notice}
      <div class="bar op-tools">${k==='opStock'?'':button('new','+ Tambah',k,'','p')}
      <input data-search placeholder="Cari data…" aria-label="Cari data">
      ${f.length?`<select data-filter aria-label="Filter"><option value="">Semua kategori / jenis</option>${options(pairs(f),'')}</select>`:''}</div>
      <div data-results></div></section>`;
  };
  function draw(section){
    const k=section.dataset.section, q=section.querySelector('[data-search]').value.toLowerCase(), f=section.querySelector('[data-filter]')?.value||'';
    const data=rowsFor(k).filter(r=>(!f||[r.kategori,r.jenis].includes(f))&&columns[k].some(([,fn])=>String(fn(r)??'').toLowerCase().includes(q)));
    if(k==='opStock') data.sort((a,b)=>a.nama.localeCompare(b.nama,'id'));
    const pages=Math.max(1,Math.ceil(data.length/pageSize));
    const current=pageIndex[k]=Math.min(pages,Math.max(1,pageIndex[k]||1));
    const visible=data.slice((current-1)*pageSize,current*pageSize);
    const actions = r => k==='opStock'?button('stock','Catat stok',k,r.id):
      k==='opLedger'?((cashSign(r.jenis)&&total(r)>paid(r.id))?button('pay','Bayar',k,r.id,'p'):'')+button('edit','Ubah',k,r.id)+button('delete','Hapus',k,r.id,'del'):
      button('edit','Ubah',k,r.id)+button('delete','Hapus',k,r.id,'del');
    section.querySelector('[data-results]').innerHTML=`<div class="table-caption"><span>${data.length?((current-1)*pageSize+1)+'–'+Math.min(current*pageSize,data.length):'0'} dari ${data.length} data</span></div><div class="tw"><table><thead><tr>${columns[k].map(([l])=>`<th>${l}</th>`).join('')}<th>Aksi</th></tr></thead><tbody>${visible.map(r=>`<tr>${columns[k].map(([,fn])=>`<td>${esc(fn(r))}</td>`).join('')}<td>${actions(r)}</td></tr>`).join('')||`<tr><td colspan="${columns[k].length+1}">Belum ada data yang cocok.</td></tr>`}</tbody></table></div>
      ${pages>1?`<div class="table-pages"><button data-op="prev" data-k="${k}" ${current===1?'disabled':''}>Sebelumnya</button><span>Halaman ${current} dari ${pages}</span><button data-op="next" data-k="${k}" ${current===pages?'disabled':''}>Berikutnya</button></div>`:''}`;
    labeli();
  }
  const originalRender = render;
  render = function(){
    keys.forEach(k=>{if(!Array.isArray(db[k]))db[k]=[]});
    originalRender();
    document.querySelectorAll('[data-section]').forEach(draw);
    if(page==='dash'){
      const v=$('view'), s=db.opCatalog.reduce((n,r)=>n+stock(r.id),0);
      const counts=Object.fromEntries(units.map(u=>[u,db.opCatalog.filter(r=>r.satuan===u).reduce((n,r)=>n+stock(r.id),0)]));
      const stockText=units.filter(u=>counts[u]).map(u=>fmt(counts[u])+' '+u).join(' · ')||'0';
      const dueIn=db.opLedger.filter(r=>cashSign(r.jenis)>0).reduce((n,r)=>n+Math.max(0,total(r)-paid(r.id)),0);
      const dueOut=db.opLedger.filter(r=>cashSign(r.jenis)<0).reduce((n,r)=>n+Math.max(0,total(r)-paid(r.id)),0);
      v.insertAdjacentHTML('afterbegin',`<h2>Operasional rongsok</h2><div class="kpi op-kpi">${card('Stok tersedia',esc(stockText))}${card('Jenis barang',db.opCatalog.length)}${card('Piutang transaksi',rp(dueIn))}${card('Utang transaksi',rp(dueOut))}</div>`);
    }
  };
  const originalArus = arus;
  arus = function(){
    return [...originalArus(),...db.opPayments.flatMap(p=>{
      const r=ledger(p.ref);
      return r?[{tgl:p.tgl,ket:r.jenis+' · '+personName(r.mitra),masuk:cashSign(r.jenis)>0,n:num(p.nominal)}]:[];
    })].sort((a,b)=>String(b.tgl).localeCompare(String(a.tgl)));
  };
  const modal=document.createElement('div');
  modal.className='ov'; modal.id='op-modal';
  modal.innerHTML='<div><h2 id="op-title"></h2><form id="op-form"></form></div>';
  document.body.append(modal);
  const form=modal.querySelector('form');
  const close=()=>modal.classList.remove('show');
  let editing=null, activeKey='', preset=null;
  function open(k,i='',presetData=null){
    activeKey=k; editing=i; preset=presetData;
    const r=(i&&row(k,i))||presetData||{};
    $('op-title').textContent=(i?'Ubah ':'Tambah ')+titleMap[k];
    let html='';
    if(k==='opCatalog'){
      html=input('nama','Nama barang',r.nama,'text','required')+
      input('kategori','Kategori',r.kategori||categoryNames[0],'text','list="op-categories" required')+
      `<datalist id="op-categories">${[...new Set([...categoryNames,...db.opCatalog.map(b=>b.kategori)])].filter(Boolean).map(c=>`<option value="${esc(c)}"></option>`).join('')}</datalist>`+
      select('satuan','Satuan',pairs(units),r.satuan||'kg',true)+
      input('beli','Harga beli per satuan (Rp)',r.beli??0,'number','min="0" step="1" required')+
      input('jual','Harga jual per satuan (Rp)',r.jual??0,'number','min="0" step="1" required')+
      input('catatan','Catatan',r.catatan);
    } else if(k==='opPeople'){
      html=input('nama','Nama / perusahaan',r.nama,'text','required')+
      select('jenis','Jenis mitra',pairs(peopleTypes),r.jenis||peopleTypes[0],true)+
      input('telp','Telepon / WhatsApp',r.telp,'tel')+input('alamat','Alamat',r.alamat)+input('catatan','Catatan',r.catatan);
    } else if(k==='opLedger'){
      html=input('tgl','Tanggal',r.tgl||iso(),'date','required')+
      select('jenis','Jenis transaksi',pairs(types),r.jenis||types[0],true)+
      '<div id="op-stock-fields"></div>'+
      select('mitra','Mitra / pemulung',peopleOptions(),r.mitra||'')+
      '<div id="op-fee-field"></div>'+input('catatan','Catatan / referensi',r.catatan)+
      '<p id="op-total" class="op-note"></p>';
    } else if(k==='opPayments'){
      html=select('ref','Transaksi',ledgerOptions(r.ref||''),r.ref||'',true)+
      input('tgl','Tanggal pembayaran',r.tgl||iso(),'date','required')+
      input('nominal','Nominal pembayaran (Rp)',r.nominal||'','number','min="1" step="1" required')+
      select('metode','Metode',pairs(['Tunai','Transfer','QRIS','Lainnya']),r.metode||'Tunai');
    }
    form.innerHTML=html+'<div class="bar"><button class="p" type="submit">Simpan</button><button type="button" data-op="close">Batal</button></div>';
    if(k==='opLedger'){
      const field=n=>form.elements.namedItem(n);
      const updateTotal=()=>{const t=field('jenis').value;const n=stockType(t)?num(field('qty')?.value)*num(field('harga')?.value):num(field('harga')?.value);$('op-total').textContent='Total: '+rp(n)};
      function fields(keep=false){
        const t=field('jenis').value, prev=keep?{barang:field('barang')?.value,qty:field('qty')?.value,harga:field('harga')?.value}:r;
        $('op-stock-fields').innerHTML=stockType(t)?
        select('barang','Barang',catalogOptions(),prev.barang||'',true)+input('qty','Jumlah',prev.qty||'','number','min="0.000001" step="any" required')+
        input('harga','Harga per satuan (Rp)',prev.harga??0,'number','min="0" step="1" required'):'';
        $('op-fee-field').innerHTML=stockType(t)?'':input('harga','Total jasa / biaya (Rp)',prev.harga??0,'number','min="0" step="1" required');
        if(field('barang'))field('barang').onchange=()=>{const b=row('opCatalog',field('barang').value);field('harga').value=b?(t==='Penjualan'?b.jual:b.beli):0;updateTotal()};
        updateTotal();
      }
      fields();
      field('jenis').onchange=()=>fields(true);
      form.oninput=updateTotal;
    } else form.oninput=null;
    if(k==='opPayments'){
      const f=form.elements.namedItem('ref');
      f.onchange=()=>{const r=ledger(f.value);if(r)form.elements.namedItem('nominal').value=total(r)-paid(r.id)};
      if(!i&&r.ref) f.dispatchEvent(new Event('change'));
    }
    modal.classList.add('show');
    form.querySelector('input,select')?.focus();
  }
  function validStock(entries){
    const balances=new Map();
    const sorted=[...entries].sort((a,b)=>String(a.tgl).localeCompare(String(b.tgl))||num(a.seq)-num(b.seq));
    for(const r of sorted){
      if(!stockType(r.jenis))continue;
      const key=String(r.barang), b=(balances.get(key)||0)+sign(r.jenis)*num(r.qty);
      if(b < -0.000001)return false;
      balances.set(key,b);
    }
    return true;
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const o=Object.fromEntries(new FormData(form).entries()), k=activeKey, old=editing?row(k,editing):null;
    if(o.nama && !o.nama.trim())return alert('Nama wajib diisi.');
    if(k==='opCatalog'){
      if(db.opCatalog.some(r=>!same(r.id,editing)&&r.nama.toLowerCase()===o.nama.trim().toLowerCase()&&r.satuan===o.satuan))return alert('Nama dan satuan barang sudah ada.');
      if(old&&old.satuan!==o.satuan&&db.opLedger.some(r=>same(r.barang,old.id)))return alert('Satuan tidak dapat diubah setelah ada transaksi.');
      o.updated=iso();
    }
    const r={...old,...o,id:old?.id||id()};
    if(k==='opLedger'){
      r.seq=old?.seq||Date.now();
      if(!stockType(r.jenis)){delete r.barang;delete r.qty}
      if(stockType(r.jenis)&&(!row('opCatalog',r.barang)||num(r.qty)<=0))return alert('Pilih barang dan jumlah yang valid.');
      if(cashSign(r.jenis)&&total(r)<=0)return alert('Total transaksi harus lebih dari nol.');
      if(paid(r.id)>total(r)||(!cashSign(r.jenis)&&paid(r.id)>0))return alert('Nilai transaksi tidak boleh lebih kecil dari pembayaran.');
      if(old&&paid(old.id)>0&&cashSign(old.jenis)!==cashSign(r.jenis))return alert('Arah transaksi yang sudah dibayar tidak dapat diubah.');
      const entries=db.opLedger.filter(x=>!same(x.id,r.id)).concat(r);
      if(!validStock(entries))return alert('Stok tidak mencukupi pada tanggal transaksi. Periksa riwayat stok.');
    }
    if(k==='opPayments'){
      const t=ledger(r.ref);
      const already=old&&same(old.ref,r.ref)?num(old.nominal):0;
      if(!t||num(r.nominal)<=0||num(r.nominal)>total(t)-paid(t.id)+already)return alert('Nominal melebihi sisa transaksi atau transaksi tidak valid.');
      if(r.tgl<t.tgl)return alert('Tanggal pembayaran tidak boleh sebelum transaksi.');
    }
    if(old)Object.assign(old,r);else db[k].unshift(r);
    save();close();render();
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-op]');if(!b)return;
    const {op,k,id:i}=b.dataset;
    if(op==='prev'||op==='next'){
      pageIndex[k]=(pageIndex[k]||1)+(op==='next'?1:-1);
      return draw(b.closest('[data-section]'));
    }
    if(op==='close')return close();
    if(op==='new')return open(k);
    if(op==='edit')return open(k,i);
    if(op==='stock')return open('opLedger','',{barang:i,jenis:'Stok masuk'});
    if(op==='pay')return open('opPayments','',{ref:i});
    if(op==='delete'){
      const r=row(k,i);if(!r)return;
      if(k==='opCatalog'&&db.opLedger.some(x=>same(x.barang,i)))return alert('Barang sudah digunakan dalam transaksi.');
      if(k==='opPeople'&&db.opLedger.some(x=>same(x.mitra,i)))return alert('Mitra sudah digunakan dalam transaksi.');
      if(k==='opLedger'&&paid(i)>0)return alert('Hapus pembayaran terkait terlebih dahulu.');
      if(k==='opLedger'&&!validStock(db.opLedger.filter(x=>!same(x.id,i))))return alert('Penghapusan menyebabkan stok negatif.');
      if(confirm('Hapus data ini?')){db[k]=db[k].filter(x=>!same(x.id,i));save();render()}
    }
  });
  document.addEventListener('input',e=>{if(e.target.matches('[data-search]')){const s=e.target.closest('[data-section]');pageIndex[s.dataset.section]=1;draw(s)}});
  document.addEventListener('change',e=>{if(e.target.matches('[data-filter]')){const s=e.target.closest('[data-section]');pageIndex[s.dataset.section]=1;draw(s)}});
  modal.addEventListener('click',e=>{if(e.target===modal)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  /* Sertakan modul baru pada buku kerja dan pemulihan cadangan. */
  excel = function(template=false){
    if(!window.XLSX)return alert('Fitur Excel memerlukan pustaka XLSX. Gunakan JSON saat offline.');
    const wb=XLSX.utils.book_new();
    const add=(name,records,header)=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(template?[]:records,{header}),name);
    for(const k in C){
      const h=['id',...C[k][1].filter(f=>f.t!=='pick').map(f=>f.k)];
      if(k==='cicilan')h.push('riwayat');
      add(k,db[k].map(r=>({...r,...(r.riwayat?{riwayat:r.riwayat.join(',')}:{})})),h);
    }
    const headers={opCatalog:['id','nama','kategori','satuan','beli','jual','catatan','updated'],opPeople:['id','nama','jenis','telp','alamat','catatan'],opLedger:['id','tgl','jenis','barang','qty','harga','mitra','catatan','seq'],opPayments:['id','ref','tgl','nominal','metode']};
    keys.forEach(k=>add(k,db[k],headers[k]));
    const h=['usaha','alamat','telp','pemilik','saldo','bank'];
    add('profil',[Object.fromEntries(h.map(k=>[k,set[k]||'']))],h);
    XLSX.writeFile(wb,(template?'template-':'')+'rongsokpro-'+iso()+'.xlsx');
  };
  impor = async function(el){
    const file=el.files[0];if(!file)return;
    try{
      let incoming;
      if(/\.xlsx$/i.test(file.name)){
        if(!window.XLSX)throw Error('Fitur Excel memerlukan pustaka XLSX.');
        const wb=XLSX.read(await file.arrayBuffer()), all=[...Object.keys(C),...keys];
        incoming={};
        for(const k of all)if(wb.Sheets[k]){
          incoming[k]=XLSX.utils.sheet_to_json(wb.Sheets[k],{defval:''}).map((r,n)=>({
            ...r,id:r.id||id(),...(k==='cicilan'?{riwayat:String(r.riwayat||'').split(',').filter(Boolean)}:{})
          }));
        }
        if(wb.Sheets.profil)incoming.set=XLSX.utils.sheet_to_json(wb.Sheets.profil)[0]||{};
      }else incoming=JSON.parse(await file.text());
      const all=[...Object.keys(C),...keys];
      if(!incoming||!all.some(k=>Array.isArray(incoming[k])))throw Error('Format cadangan tidak dikenali.');
      for(const k of all){
        if(incoming[k]!==undefined&&!Array.isArray(incoming[k]))throw Error('Data '+k+' tidak valid.');
        if(incoming[k]?.some(r=>!r||typeof r!=='object'||!r.id))throw Error('ID pada '+k+' tidak valid.');
      }
      const next={...incoming};
      keys.forEach(k=>{next[k]=next[k]||[]});
      if(!validStock(next.opLedger))throw Error('Riwayat stok dalam cadangan tidak valid.');
      for(const r of next.opLedger){
        if(!types.includes(r.jenis)||stockType(r.jenis)&&(!next.opCatalog.some(b=>same(b.id,r.barang))||num(r.qty)<=0)||num(r.harga)<0)throw Error('Transaksi dalam cadangan tidak valid.');
      }
      for(const p of next.opPayments){
        const t=next.opLedger.find(r=>same(r.id,p.ref));
        if(!t||num(p.nominal)<=0)throw Error('Pembayaran dalam cadangan tidak valid.');
      }
      for(const t of next.opLedger)if(next.opPayments.filter(p=>same(p.ref,t.id)).reduce((s,p)=>s+num(p.nominal),0)>total(t))throw Error('Pembayaran melebihi total transaksi.');
      if(!confirm('Ganti seluruh data perangkat dengan cadangan ini? Ekspor data saat ini terlebih dahulu jika diperlukan.'))return;
      db=next;fix();set=db.set=db.set||{};
      if(!db.opCatalog.length&&!db.opSeeded){
        RONGSOK_SEED.forEach(([kategori,satuan,items])=>items.forEach(([nama,beli,jual])=>db.opCatalog.push({id:id(),nama,kategori,satuan,beli,jual,catatan:'Harga contoh, silakan diperbarui',updated:iso()})));
      }
      db.opSeeded=true;save();render();alert('Cadangan berhasil dipulihkan.');
    }catch(e){alert(e.message||'Cadangan tidak valid.')}finally{el.value=''}
  };
  render();
})();
