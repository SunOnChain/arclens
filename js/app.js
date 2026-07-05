// ── DATA ──
const photos = [
  {id:1,title:'Misty Alpine Ridge',creator:'0x3f8a…2c4e',price:12,lic:'commercial',cat:'Nature',catCls:'b-nature',emoji:'🌿',cam:'Sony A7R V',res:'61MP',views:'14.2k',likes:'892',desc:'Early morning mist rolling over the alpine ridge — a 2-hour hike rewarded with this frame.',colors:['#1A3A4A','#2D6A8A','#4BA3C8','#A8D8F0']},
  {id:2,title:'Neon City Rain',creator:'0x7b2c…9f1a',price:8,lic:'personal',cat:'Street',catCls:'b-street',emoji:'🏙️',cam:'Fujifilm X-T5',res:'40MP',views:'8.7k',likes:'543',desc:'Tokyo at midnight, streets glazed with rain and neon afterglow.',colors:['#1A0A2E','#4A1580','#8B30CC','#C460FF']},
  {id:3,title:'Desert Geometry',creator:'0x1d9e…4a7b',price:25,lic:'exclusive',cat:'Travel',catCls:'b-travel',emoji:'✈️',cam:'Hasselblad X2D',res:'100MP',views:'22.1k',likes:'1.4k',desc:'Abstract dunes carved by Saharan wind into perfect geometric waves.',colors:['#3D2010','#7A4020','#C47040','#E8A870']},
  {id:4,title:'Underwater Bloom',creator:'0x9c4d…3b8e',price:18,lic:'commercial',cat:'Wildlife',catCls:'b-wildlife',emoji:'🦋',cam:'Nikon Z9',res:'45MP',views:'17.9k',likes:'1.1k',desc:'Bioluminescent jellyfish drifting through pitch-black deep sea.',colors:['#001528','#003D6B','#0070CC','#40AAFF']},
  {id:5,title:'Kyoto Corridor',creator:'0x5e2f…7d9c',price:15,lic:'commercial',cat:'Travel',catCls:'b-travel',emoji:'✈️',cam:'Leica M11',res:'60MP',views:'31.0k',likes:'2.3k',desc:'Golden hour through 10,000 vermillion torii gates in Fushimi.',colors:['#3D1000','#802010','#D04020','#FF7040']},
  {id:6,title:'Fog Architecture',creator:'0x3f8a…2c4e',price:9,lic:'personal',cat:'Architecture',catCls:'b-arch',emoji:'🏛️',cam:'Sony A7R V',res:'61MP',views:'6.3k',likes:'411',desc:'Brutalist concrete shapes emerging from morning fog in Berlin.',colors:['#1E2028','#3A3A4E','#606080','#9898B8']},
  {id:7,title:'Autumn Portal',creator:'0xab3c…1f6d',price:40,lic:'exclusive',cat:'Nature',catCls:'b-nature',emoji:'🌿',cam:'Phase One XT',res:'150MP',views:'45.6k',likes:'3.8k',desc:'A single maple arch framing the valley at peak autumn color.',colors:['#2A1000','#6B2800','#CC5200','#FF8C30']},
  {id:8,title:'Salt Flat Mirror',creator:'0x7b2c…9f1a',price:22,lic:'commercial',cat:'Drone',catCls:'b-drone',emoji:'🚁',cam:'Canon R5',res:'45MP',views:'28.4k',likes:'2.0k',desc:'Uyuni salt flats flooded, Bolivia turned into the world\'s largest mirror.',colors:['#0A1828','#1A3855','#4080AA','#90C8F0']},
  {id:9,title:'Cherry Bokeh',creator:'0x9c4d…3b8e',price:7,lic:'personal',cat:'Portrait',catCls:'b-portrait',emoji:'🧑',cam:'Fujifilm GFX 100S',res:'102MP',views:'9.1k',likes:'702',desc:'Wide-open at f/1.2, cherry blossoms dissolve into circles of light.',colors:['#280010','#600030','#CC2060','#FF80A8']},
  {id:10,title:'Volcanic Dawn',creator:'0x1d9e…4a7b',price:55,lic:'exclusive',cat:'Nature',catCls:'b-nature',emoji:'🌿',cam:'Sony A1',res:'50MP',views:'52.7k',likes:'4.1k',desc:'Lava meeting the Pacific at sunrise — a once-in-a-decade shot.',colors:['#200800','#5A1800','#CC4000','#FF8000']},
  {id:11,title:'Ice Cave Blue',creator:'0x5e2f…7d9c',price:30,lic:'commercial',cat:'Travel',catCls:'b-travel',emoji:'✈️',cam:'Nikon Z8',res:'45MP',views:'38.2k',likes:'2.9k',desc:'Iceland glacier cave lit by natural ice-filtered daylight.',colors:['#001020','#002848','#0060A0','#40A8E8']},
  {id:12,title:'Minimal Shadow',creator:'0xab3c…1f6d',price:6,lic:'personal',cat:'Abstract',catCls:'b-abstract',emoji:'🎨',cam:'Sigma fp L',res:'61MP',views:'4.8k',likes:'299',desc:'A single shadow on white concrete — the most restrained frame I\'ve made.',colors:['#D8D4CE','#C0BDB8','#A8A4A0','#888480']},
];

const txData = [
  {type:'b',icon:'💸',name:'Mountain Sunset',sub:'Personal · 2h ago',amt:'-12 USDC',cls:'neg'},
  {type:'s',icon:'💚',name:'Urban Grid',sub:'Commercial · 1d ago',amt:'+25 USDC',cls:'pos'},
  {type:'b',icon:'💸',name:'Ocean Series',sub:'Commercial · 3d ago',amt:'-45 USDC',cls:'neg'},
  {type:'s',icon:'💚',name:'Desert Light',sub:'Personal · 5d ago',amt:'+8 USDC',cls:'pos'},
  {type:'s',icon:'💚',name:'Forest Collection',sub:'Exclusive · 1w ago',amt:'+120 USDC',cls:'pos'},
];

// ── RENDER GRID ──
function renderGrid() {
  const grid = document.getElementById('photoGrid');
  grid.innerHTML = '';
  photos.forEach(p => {
    const licCls = p.lic === 'personal' ? 'lic-p' : p.lic === 'commercial' ? 'lic-c' : 'lic-e';
    const licLbl = p.lic.charAt(0).toUpperCase() + p.lic.slice(1);
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML = `
      <div class="card-img-wrap">
        <svg class="card-img-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cg${p.id}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${p.colors[0]}"/>
              <stop offset="35%" stop-color="${p.colors[1]}"/>
              <stop offset="70%" stop-color="${p.colors[2]}"/>
              <stop offset="100%" stop-color="${p.colors[3]}"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#cg${p.id})"/>
          <text x="100" y="88" text-anchor="middle" font-size="40" opacity=".25">📷</text>
          <text x="100" y="130" text-anchor="middle" font-size="11" fill="rgba(255,255,255,.4)" font-family="sans-serif">${p.title}</text>
        </svg>
        <button class="card-arrow" onclick="event.stopPropagation();openPhoto(${p.id})">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </button>
        <button class="card-like" onclick="event.stopPropagation();toggleLike(this)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div class="card-badge ${p.catCls}">${p.emoji} ${p.cat}</div>
      </div>
      <div class="card-info">
        <div class="card-title">${p.title}</div>
        <div class="card-creator">by ${p.creator}</div>
        <div class="card-footer">
          <div class="card-price">
            <div class="usdc-dot"></div>
            <span class="card-price-text">${p.price} USDC</span>
          </div>
          <span class="card-lic ${licCls}">${licLbl}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openPhoto(p.id));
    grid.appendChild(card);
  });
}

// ── PHOTO MODAL ──
let currentPhoto = null;
let selectedLic = 'personal';

function openPhoto(id) {
  const p = typeof id === 'number' ? photos.find(x => x.id === id) : id;
  currentPhoto = p;
  selectedLic = 'personal';

  // image
  document.getElementById('modalImg').innerHTML = `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mg${p.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.colors[0]}"/>
          <stop offset="35%" stop-color="${p.colors[1]}"/>
          <stop offset="70%" stop-color="${p.colors[2]}"/>
          <stop offset="100%" stop-color="${p.colors[3]}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#mg${p.id})"/>
      <text x="200" y="135" text-anchor="middle" font-size="60" opacity=".2">📷</text>
      <text x="200" y="185" text-anchor="middle" font-size="14" fill="rgba(255,255,255,.35)" font-family="sans-serif">${p.title}</text>
    </svg>
  `;

  // badge
  const badge = document.getElementById('modalImgBadge');
  badge.textContent = `${p.emoji} ${p.cat}`;
  badge.className = `img-badge ${p.catCls}`;

  document.getElementById('mTitle').textContent = p.title;
  document.getElementById('mCreator').textContent = `by ${p.creator}`;
  document.getElementById('mDesc').textContent = p.desc;
  document.getElementById('mCam').textContent = p.cam;
  document.getElementById('mRes').textContent = p.res;
  document.getElementById('mViews').textContent = p.views;
  document.getElementById('mLikes').textContent = p.likes;

  const personal = p.price;
  const commercial = Math.round(p.price * 2.5);
  const exclusive = Math.round(p.price * 10);
  document.getElementById('lp1').textContent = personal + ' USDC';
  document.getElementById('lp2').textContent = commercial + ' USDC';
  document.getElementById('lp3').textContent = exclusive + ' USDC';
  document.getElementById('buyPrice').textContent = personal + ' USDC';

  document.querySelectorAll('.lic-card').forEach((c,i) => c.classList.toggle('sel', i===0));

  document.getElementById('photoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePhotoModal(e) {
  if (e.target === document.getElementById('photoModal')) _closePhoto();
}
function _closePhoto() {
  document.getElementById('photoModal').classList.remove('open');
  document.body.style.overflow = '';
}

function selectLic(el, type) {
  document.querySelectorAll('.lic-card').forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
  selectedLic = type;
  const p = currentPhoto;
  const prices = {personal:p.price, commercial:Math.round(p.price*2.5), exclusive:Math.round(p.price*10)};
  document.getElementById('buyPrice').textContent = prices[type] + ' USDC';
}

function handleBuy() {
  _closePhoto();
  showToast('🎉 License minted on Arc!');
}

// ── WALLET ──
function openWalletPanel() {
  renderTx();
  document.getElementById('walletModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeWalletModal(e) { if(e.target===document.getElementById('walletModal')) _closeWallet(); }
function _closeWallet() { document.getElementById('walletModal').classList.remove('open'); document.body.style.overflow=''; }

function renderTx() {
  const el = document.getElementById('txList');
  el.innerHTML = txData.map(t => `
    <div class="tx-item">
      <div class="tx-ico ${t.type}">${t.icon}</div>
      <div class="tx-info">
        <div class="tx-name">${t.name}</div>
        <div class="tx-sub">${t.sub}</div>
      </div>
      <div class="tx-amt ${t.cls}">${t.amt}</div>
    </div>
  `).join('');
}

// ── UPLOAD ──
function openUpload() {
  document.getElementById('uploadModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeUploadModal(e) { if(e.target===document.getElementById('uploadModal')) _closeUpload(); }
function _closeUpload() { document.getElementById('uploadModal').classList.remove('open'); document.body.style.overflow=''; }

function simulateUpload() {
  const wrap = document.getElementById('progWrap');
  const fill = document.getElementById('progFill');
  const lbl  = document.getElementById('progLbl');
  const stages = ['Compressing image…','Uploading to IPFS…','Generating CID…','Registering on Arc…','Done! 🎉'];
  wrap.style.display = 'block';
  let pct = 0, stage = 0;
  const iv = setInterval(() => {
    pct = Math.min(pct + 7, 100);
    fill.style.width = pct + '%';
    const si = Math.floor(pct / 25);
    if (si !== stage && si < stages.length) { stage = si; lbl.textContent = stages[stage]; }
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        _closeUpload();
        wrap.style.display = 'none';
        fill.style.width = '0%';
        lbl.textContent = 'Compressing image…';
        showToast('🚀 Photo published to ArcLens!');
      }, 700);
    }
  }, 120);
}

// ── SORT ──
function toggleSort() {
  document.getElementById('sortDrop').classList.toggle('open');
}
function setSort(label) {
  document.getElementById('sortLabel').textContent = label;
  document.getElementById('sortDrop').classList.remove('open');
  showToast('✅ Sorted: ' + label);
}
document.addEventListener('click', e => {
  if (!e.target.closest('.sort-bar')) document.getElementById('sortDrop').classList.remove('open');
});

// ── CHIPS ──
function setChip(el) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

// ── NAV ──
function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

// ── LIKE ──
function toggleLike(btn) {
  btn.classList.toggle('liked');
  if (btn.classList.contains('liked')) {
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="#E11D48" stroke="#E11D48" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
    showToast('❤️ Added to favorites');
  } else {
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }
}

// ── PAGINATION ──
let currentPage = 1;
function changePage(d) { goPage(Math.max(1, Math.min(3, currentPage + d))); }
function goPage(n) {
  currentPage = n;
  document.querySelectorAll('.page-num').forEach((b,i) => b.classList.toggle('active', i+1===n));
  window.scrollTo({top:0,behavior:'smooth'});
  showToast('📄 Page ' + n);
}

// ── TOAST ──
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ── SEARCH ──
function doSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (q) showToast('🔍 Searching: ' + q);
}
document.getElementById('searchInput').addEventListener('keydown', e => { if(e.key==='Enter') doSearch(); });

// ── INIT ──
renderGrid();
