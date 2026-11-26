/* ============================================
   WAY TO SHINE — App Logic
   ============================================ */

// ═══════ DATA ═══════

const ednMembers = [
    { id:'edn01', name:'Dawika', nick:'ดาว', real:'ดาวิกา สุริยัน', age:18, ig:'@dawika.edn48', emoji:'⭐', group:'EDN48', gen:'1', votes:1247 },
    { id:'edn02', name:'Stella', nick:'สเตลล่า', real:'สเตลล่า ภัทรวดี', age:19, ig:'@stella.edn48', emoji:'🌟', group:'EDN48', gen:'1', votes:1102 },
    { id:'edn03', name:'Bright', nick:'ไบร์ท', real:'ไบร์ท ชลิตา', age:17, ig:'@bright.edn48', emoji:'✨', group:'EDN48', gen:'1', votes:985 },
    { id:'edn04', name:'Nova',   nick:'โนว่า', real:'โนว่า ปรียานันท์', age:20, ig:'@nova.edn48', emoji:'💫', group:'EDN48', gen:'1', votes:876 },
    { id:'edn05', name:'Saeng',  nick:'แสง', real:'แสงดาว กัญญ์วรา', age:18, ig:'@saeng.edn48', emoji:'🔆', group:'EDN48', gen:'2', votes:812 },
    { id:'edn06', name:'Fah',    nick:'ฟ้า', real:'ฟ้าใส มณีรัตน์', age:19, ig:'@fah.edn48', emoji:'🌠', group:'EDN48', gen:'2', votes:756 },
    { id:'edn07', name:'Napa',   nick:'นภา', real:'นภาพร ศรีสว่าง', age:17, ig:'@napa.edn48', emoji:'⚡', group:'EDN48', gen:'2', votes:698 },
    { id:'edn08', name:'Prao',   nick:'พราว', real:'พราวพิมล ดาราวงศ์', age:18, ig:'@prao.edn48', emoji:'🌙', group:'EDN48', gen:'2', votes:645 },
];

const tlpMembers = [
    { id:'tlp01', name:'Tulip',   nick:'ทิวลิป', real:'ทิวลิป ศิริพร', age:18, ig:'@tulip.tlp48', emoji:'🌷', group:'TLP48', gen:'1', votes:1189 },
    { id:'tlp02', name:'Rose',    nick:'โรส', real:'โรสมารี วรรณดี', age:19, ig:'@rose.tlp48', emoji:'🌹', group:'TLP48', gen:'1', votes:1056 },
    { id:'tlp03', name:'Lily',    nick:'ลิลลี่', real:'ลิลลี่ ปัทมา', age:17, ig:'@lily.tlp48', emoji:'🪷', group:'TLP48', gen:'1', votes:934 },
    { id:'tlp04', name:'Iris',    nick:'ไอริส', real:'ไอริส กมลชนก', age:20, ig:'@iris.tlp48', emoji:'💐', group:'TLP48', gen:'1', votes:867 },
    { id:'tlp05', name:'Daisy',   nick:'เดซี่', real:'เดซี่ พิมพ์มาดา', age:18, ig:'@daisy.tlp48', emoji:'🌸', group:'TLP48', gen:'2', votes:798 },
    { id:'tlp06', name:'Violet',  nick:'ไวโอเล็ต', real:'ไวโอเล็ต ชนิกานต์', age:19, ig:'@violet.tlp48', emoji:'🌺', group:'TLP48', gen:'2', votes:723 },
    { id:'tlp07', name:'Jasmine', nick:'แจส', real:'แจสมิน ภัทรา', age:17, ig:'@jasmine.tlp48', emoji:'🌼', group:'TLP48', gen:'2', votes:687 },
    { id:'tlp08', name:'Orchid',  nick:'ออร์คิด', real:'ออร์คิด สิรินทร์', age:18, ig:'@orchid.tlp48', emoji:'🏵️', group:'TLP48', gen:'2', votes:612 },
];

const allMembers = [...ednMembers, ...tlpMembers];

const ednEvents = [
    { day:'28', month:'NOV', title:'EDN48 Mini Concert', desc:'สยามพารากอน, 18:00', tag:'LIVE', cls:'tag-live' },
    { day:'03', month:'DEC', title:'Fan Meeting Vol.2', desc:'MCC Hall, 14:00', tag:'EVENT', cls:'tag-event' },
    { day:'10', month:'DEC', title:'2nd Single Release', desc:'ปล่อยซิงเกิลที่ 2', tag:'RELEASE', cls:'tag-release' },
    { day:'15', month:'DEC', title:'Joint Live EDN48×TLP48', desc:'Impact Arena, 19:00', tag:'LIVE', cls:'tag-live' },
    { day:'25', month:'DEC', title:'Christmas Special', desc:'CentralWorld, 17:00', tag:'EVENT', cls:'tag-event' },
];
const tlpEvents = [
    { day:'29', month:'NOV', title:'TLP48 Showcase', desc:'เซ็นทรัลเวิลด์, 16:00', tag:'LIVE', cls:'tag-live' },
    { day:'05', month:'DEC', title:'Fan Sign Event', desc:'สยามเซ็นเตอร์, 13:00', tag:'EVENT', cls:'tag-event' },
    { day:'12', month:'DEC', title:'Tulip Garden MV', desc:'Music Video Release', tag:'RELEASE', cls:'tag-release' },
    { day:'15', month:'DEC', title:'Joint Live EDN48×TLP48', desc:'Impact Arena, 19:00', tag:'LIVE', cls:'tag-live' },
    { day:'31', month:'DEC', title:'New Year Countdown', desc:'สยามพารากอน, 22:00', tag:'EVENT', cls:'tag-event' },
];

const songs = [
    { num:'01', title:'Starlight Symphony', artist:'EDN48', dur:'4:12', group:'edn' },
    { num:'02', title:'Shining Forever', artist:'EDN48', dur:'3:48', group:'edn' },
    { num:'03', title:'Night Sky Promise', artist:'EDN48', dur:'4:05', group:'edn' },
    { num:'04', title:'Tulip Garden', artist:'TLP48', dur:'3:56', group:'tlp' },
    { num:'05', title:'Bloom With Me', artist:'TLP48', dur:'4:02', group:'tlp' },
    { num:'06', title:'Petal Promise', artist:'TLP48', dur:'3:45', group:'tlp' },
];

const shopItems = [
    { icon:'📸', name:'Digital Photo Set', price:50 },
    { icon:'🎵', name:'Exclusive Audio', price:30 },
    { icon:'🃏', name:'Photo Card', price:80 },
    { icon:'💌', name:'Digital Letter', price:40 },
    { icon:'🎁', name:'Mystery Box', price:100 },
    { icon:'👑', name:'VIP Badge', price:200 },
];

const redeemCodes = {
    'SHINE2026':        { stars:50, tokens:100, msg:'Welcome Gift! ⭐' },
    'EDEN48':           { stars:30, tokens:50,  msg:'EDEN Club Bonus!' },
    'STARLIGHT':        { stars:100, tokens:0,  msg:'100 Stars! ⭐' },
    'TULIPGARDEN':      { stars:0,  tokens:150, msg:'150 Tokens! 🛍️' },
    'WAYTOSHINEFOREVER': { stars:200, tokens:200, msg:'Super Reward! 🎉' },
};

// ═══════ STATE ═══════

let state = loadState();
let currentGroup = 'edn'; // 'edn' or 'tlp'
let pageHistory = ['welcome'];

function defaultState() {
    return { stars:100, tokens:200, oshi:[], kamiOshi:null, usedCodes:[], votes:{} };
}
function loadState() {
    try { const s = localStorage.getItem('wts'); if(s) return JSON.parse(s); } catch(e){}
    return defaultState();
}
function save() { localStorage.setItem('wts', JSON.stringify(state)); updateCurrencyUI(); }

// ═══════ NAVIGATION ═══════

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + page);
    if(el) { el.classList.add('active'); }

    pageHistory.push(page);

    // Update header
    updateHeader(page);
    // Update bottom nav
    updateBottomNav(page);
    // Scroll top
    window.scrollTo({ top: 0 });

    // Page-specific renders
    if(page === 'spark') renderSparkPage();
    if(page === 'major-vote') renderVotePage();
    if(page === 'account') renderAccount();
    if(page === 'eden-club' || page === 'tulips-zone') renderClubPage(page);
    if(page === 'music') renderMusicPage();
    if(page === 'artists') renderArtistsPage();
    if(page.startsWith('members-')) renderMembersPage(page);
}

function goBack() {
    pageHistory.pop();
    const prev = pageHistory[pageHistory.length - 1] || 'welcome';
    pageHistory.pop(); // navigateTo will push again
    navigateTo(prev);
}

function selectGroup(g) {
    currentGroup = g;
    navigateTo(g === 'edn' ? 'edn-home' : 'tlp-home');
}

function navHome() {
    navigateTo(currentGroup === 'edn' ? 'edn-home' : 'tlp-home');
}
function navMembers() {
    navigateTo(currentGroup === 'edn' ? 'members-edn' : 'members-tlp');
}
function navClub() {
    navigateTo(currentGroup === 'edn' ? 'eden-club' : 'tulips-zone');
}

function updateHeader(page) {
    const back = document.getElementById('headerBack');
    const title = document.getElementById('headerTitle');
    const icon = document.getElementById('headerHomeIcon');

    const titles = {
        'welcome': 'WAY TO SHINE',
        'edn-home': 'EDN48',
        'tlp-home': 'TLP48',
        'members-edn': 'EDN48 MEMBERS',
        'members-tlp': 'TLP48 MEMBERS',
        'eden-club': 'EDEN CLUB',
        'tulips-zone': 'TULIPS ZONE',
        'music': 'MUSIC AUDIO',
        'spark': 'SPARK',
        'major-vote': 'MAJOR VOTE',
        'account': 'MY ACCOUNT',
        'artists': 'ARTISTS',
    };

    title.textContent = titles[page] || 'WAY TO SHINE';

    if(page === 'welcome' || page === 'edn-home' || page === 'tlp-home') {
        back.style.display = 'none';
        icon.style.display = '';
        icon.textContent = page === 'tlp-home' ? '🏠' : '🏠';
    } else {
        back.style.display = '';
        icon.style.display = 'none';
    }
}

function updateBottomNav(page) {
    const items = document.querySelectorAll('.bnav-item');
    items.forEach(i => i.classList.remove('active'));

    const clubLabel = document.getElementById('bnav-club-label');
    const clubIcon = document.getElementById('bnav-club-icon');

    if(currentGroup === 'tlp') {
        clubLabel.textContent = 'TULIPS ZONE';
        clubIcon.className = 'fas fa-seedling';
    } else {
        clubLabel.textContent = 'EDEN CLUB';
        clubIcon.className = 'fas fa-crown';
    }

    // Highlight active
    let active = 'home';
    if(page.includes('member') || page === 'artists') active = 'members';
    else if(page.includes('club') || page.includes('zone')) active = 'club';
    else if(page === 'music') active = 'music';
    else if(page === 'account' || page === 'spark' || page === 'major-vote') active = 'account';

    items.forEach(i => { if(i.dataset.page === active) i.classList.add('active'); });
}

// ═══════ RENDER: EVENTS ═══════

function renderEvents(containerId, events, isTlp) {
    const c = document.getElementById(containerId);
    if(!c) return;
    c.innerHTML = events.map(e => `
        <div class="event-row ${isTlp ? 'tlp-event' : ''}">
            <div class="event-date-box">
                <div class="day">${e.day}</div>
                <div class="month">${e.month}</div>
            </div>
            <div class="event-info"><h4>${e.title}</h4><p>${e.desc}</p></div>
            <span class="event-tag ${e.cls}">${e.tag}</span>
        </div>
    `).join('');
}

// ═══════ RENDER: FANS DAY ═══════

function renderFansDay(containerId) {
    const c = document.getElementById(containerId);
    if(!c) return;
    const today = new Date();
    let html = '';
    for(let i = -4; i <= 2; i++) {
        const d = new Date(today); d.setDate(d.getDate() + i);
        const day = d.getDate();
        const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        const label = `${day} ${monthNames[d.getMonth()]}`;
        const isToday = i === 0;
        const isPast = i < 0;
        html += `
            <div class="fd-circle">
                <div class="fd-dot ${isPast ? 'checked' : ''} ${isToday ? 'today' : ''}">
                    ${isPast ? '✓' : (isToday ? day : day)}
                </div>
                <span class="fd-label ${isToday ? 'today-label' : ''}">${isToday ? 'Today' : label}</span>
            </div>
        `;
    }
    c.innerHTML = html;
}

// ═══════ RENDER: SPARK MEMBERS SCROLL ═══════

function renderSparkScroll(containerId) {
    const c = document.getElementById(containerId);
    if(!c) return;
    const sorted = [...allMembers].sort((a,b) => getVotes(b) - getVotes(a));
    c.innerHTML = sorted.slice(0,6).map(m => {
        const isEdn = m.group === 'EDN48';
        return `
            <div class="spark-member-card">
                <div class="smc-avatar ${isEdn ? 'edn-av' : 'tlp-av'}">${m.emoji}</div>
                <div class="smc-name">${m.name}</div>
                <div class="smc-group ${isEdn ? '' : 'tlp-g'}">${m.group}</div>
                <div class="smc-stars">⭐ ${getVotes(m).toLocaleString()} STAR</div>
                <button class="smc-btn" onclick="openVoteModal('${m.id}')">Send Star</button>
            </div>
        `;
    }).join('');
}

function getVotes(m) { return (state.votes[m.id] || 0) + m.votes; }

// ═══════ RENDER: SPARK PAGE ═══════

function renderSparkPage() {
    // Featured
    const sorted = [...allMembers].sort((a,b) => getVotes(b) - getVotes(a));
    const top = sorted[0];
    const isEdn = top.group === 'EDN48';
    document.getElementById('sparkFeatured').innerHTML = `
        <div class="spark-featured-card">
            <div class="sf-decor sf-decor-1"></div>
            <div class="sf-decor sf-decor-2"></div>
            <div class="sf-decor sf-decor-3"></div>
            <div class="spark-card-top" style="position:relative;z-index:1;margin-bottom:4px">
                <span class="spark-label">${top.group}</span>
                <span class="sf-open-btn" onclick="navigateTo('major-vote')">Open</span>
            </div>
            <div class="sf-avatar" style="${isEdn ? '' : 'background:var(--tlp-bg);border-color:var(--tlp-light);color:var(--tlp)'}">${top.emoji}</div>
            <div class="sf-name">${top.name}</div>
            <div class="sf-group" style="${isEdn ? '' : 'color:var(--tlp)'}">${top.group}</div>
            <div class="sf-stars">⭐ ${getVotes(top).toLocaleString()} STAR</div>
            <span>SPARK OF THE MONTH</span>
            <div style="margin-top:8px">
                <button class="sf-send-btn" onclick="openVoteModal('${top.id}')">Send Star</button>
            </div>
        </div>
    `;
    // Fans Day
    renderFansDay('sparkFansDayCircles');
    // Scroll
    renderSparkScroll('sparkMembersScroll');
    // Ranking
    renderSparkRanking();
}

function renderSparkRanking() {
    const sorted = [...allMembers].sort((a,b) => getVotes(b) - getVotes(a));
    document.getElementById('sparkRanking').innerHTML = sorted.map((m, i) => {
        const isEdn = m.group === 'EDN48';
        return `
            <div class="rank-row">
                <div class="rank-num">${i+1}</div>
                <div class="rank-avatar ${isEdn ? 'edn-av' : 'tlp-av'}">${m.emoji}</div>
                <div class="rank-info">
                    <h4>${m.name}</h4>
                    <span class="rank-group ${isEdn ? 'edn-g' : 'tlp-g'}">${m.group}</span>
                </div>
                <div class="rank-stars">⭐ ${getVotes(m).toLocaleString()} STAR</div>
                <button class="rank-send-btn" onclick="openVoteModal('${m.id}')">Send Star</button>
            </div>
        `;
    }).join('');
}

// ═══════ RENDER: MEMBERS PAGE ═══════

function renderMembersPage(page) {
    const isEdn = page === 'members-edn';
    const members = isEdn ? ednMembers : tlpMembers;
    const listId = isEdn ? 'ednMembersList' : 'tlpMembersList';
    const countId = isEdn ? 'ednMemberCount' : 'tlpMemberCount';
    renderMembersList(listId, members, isEdn);
    document.getElementById(countId).textContent = members.length + ' Members';
}

function renderMembersList(containerId, members, isEdn) {
    const c = document.getElementById(containerId);
    if(!c) return;
    c.innerHTML = members.map(m => {
        const isOshi = state.oshi.includes(m.id);
        const isKami = state.kamiOshi === m.id;
        return `
            <div class="ml-card" onclick="openMemberModal('${m.id}')">
                <div class="ml-avatar ${isEdn ? 'edn-av' : 'tlp-av'}">${m.emoji}</div>
                <div class="ml-info">
                    <h4>${m.name} <span style="font-weight:400;font-size:0.75rem;color:var(--text-light)">${m.nick}</span></h4>
                    <p>${m.real} · ${m.age} ปี</p>
                </div>
                <div class="ml-actions">
                    <button class="ml-btn ${isOshi ? 'oshi-active' : ''}" onclick="event.stopPropagation();toggleOshi('${m.id}')">❤️</button>
                    <button class="ml-btn ${isKami ? 'kami-active' : ''}" onclick="event.stopPropagation();setKamiOshi('${m.id}')">👑</button>
                </div>
            </div>
        `;
    }).join('');
}

function filterGen(group, gen, btn) {
    // Update tab UI
    btn.parentElement.querySelectorAll('.gen-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    const isEdn = group === 'edn';
    const members = isEdn ? ednMembers : tlpMembers;
    const filtered = gen === 'all' ? members : members.filter(m => m.gen === gen);
    const listId = isEdn ? 'ednMembersList' : 'tlpMembersList';
    const countId = isEdn ? 'ednMemberCount' : 'tlpMemberCount';
    renderMembersList(listId, filtered, isEdn);
    document.getElementById(countId).textContent = filtered.length + ' Members';
}

// ═══════ RENDER: ARTISTS ═══════

function renderArtistsPage() {
    const ednScroll = document.getElementById('artistsEdnScroll');
    const tlpScroll = document.getElementById('artistsTlpScroll');
    if(ednScroll) ednScroll.innerHTML = ednMembers.map(m => `
        <div class="artist-card" onclick="openMemberModal('${m.id}')">
            <div class="artist-av edn-av">${m.emoji}</div>
            <h4>${m.name}</h4><p>${m.nick}</p>
        </div>
    `).join('');
    if(tlpScroll) tlpScroll.innerHTML = tlpMembers.map(m => `
        <div class="artist-card" onclick="openMemberModal('${m.id}')">
            <div class="artist-av tlp-av">${m.emoji}</div>
            <h4>${m.name}</h4><p>${m.nick}</p>
        </div>
    `).join('');
}

// ═══════ RENDER: CLUB ═══════

function renderClubPage(page) {
    updateCurrencyUI();
    renderShop(page === 'eden-club' ? 'shopGrid' : 'shopGridTlp');
}

function renderShop(id) {
    const c = document.getElementById(id);
    if(!c) return;
    c.innerHTML = shopItems.map(item => `
        <div class="shop-card" onclick="buyItem('${item.name}',${item.price})">
            <div class="shop-emoji">${item.icon}</div>
            <h5>${item.name}</h5>
            <div class="shop-price">🪙 ${item.price} TOKEN</div>
            <button class="shop-buy-btn">BUY</button>
        </div>
    `).join('');
}

// ═══════ RENDER: MUSIC ═══════

function renderMusicPage() {
    document.getElementById('musicTokens').textContent = state.tokens;
    const c = document.getElementById('songsList');
    if(!c) return;
    c.innerHTML = songs.map(s => `
        <div class="song-row">
            <span class="song-num">${s.num}</span>
            <div class="song-info"><h4>${s.title}</h4><p>${s.artist} · ${s.dur}</p></div>
            <button class="song-play" onclick="showToast('♫ Now Playing: ${s.title}','info')"><i class="fas fa-play"></i></button>
        </div>
    `).join('');
}

// ═══════ RENDER: VOTE PAGE ═══════

function renderVotePage() {
    document.getElementById('voteStarBalance').textContent = state.stars;
    renderVoteList('all');
}

function renderVoteList(filter) {
    let members = allMembers;
    if(filter === 'edn') members = ednMembers;
    if(filter === 'tlp') members = tlpMembers;
    const sorted = [...members].sort((a,b) => getVotes(b) - getVotes(a));
    document.getElementById('voteList').innerHTML = sorted.map((m,i) => {
        const isEdn = m.group === 'EDN48';
        return `
            <div class="rank-row">
                <div class="rank-num">${i+1}</div>
                <div class="rank-avatar ${isEdn ? 'edn-av' : 'tlp-av'}">${m.emoji}</div>
                <div class="rank-info">
                    <h4>${m.name}</h4>
                    <span class="rank-group ${isEdn ? 'edn-g' : 'tlp-g'}">${m.group}</span>
                </div>
                <div class="rank-stars">⭐ ${getVotes(m).toLocaleString()}</div>
                <button class="rank-send-btn" onclick="openVoteModal('${m.id}')">Send Star</button>
            </div>
        `;
    }).join('');
}

function switchVoteTab(filter, btn) {
    btn.parentElement.querySelectorAll('.vote-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderVoteList(filter);
}

// ═══════ RENDER: ACCOUNT ═══════

function renderAccount() {
    document.getElementById('statOshi').textContent = state.oshi.length;
    document.getElementById('statKami').textContent = state.kamiOshi ? 1 : 0;
    document.getElementById('statStars').textContent = state.stars;
    document.getElementById('statTokens').textContent = state.tokens;
    document.getElementById('accMenuStars').textContent = state.stars;
    document.getElementById('accMenuTokens').textContent = state.tokens;

    const kamiName = document.getElementById('kamiOshiName');
    if(state.kamiOshi) {
        const m = findMember(state.kamiOshi);
        kamiName.textContent = m ? m.name : '—';
    } else {
        kamiName.textContent = '—';
    }
}

function showOshiList() {
    const body = document.getElementById('oshiModalBody');
    if(state.oshi.length === 0) {
        body.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-light)"><p>ยังไม่มี Oshi</p><p>ไปกด ❤️ ที่หน้า Members ได้เลย!</p></div>';
    } else {
        body.innerHTML = `<h3 style="font-size:1rem;font-weight:800;margin-bottom:12px">❤️ MY OSHI LIST (${state.oshi.length})</h3>` +
            state.oshi.map(id => {
                const m = findMember(id);
                if(!m) return '';
                const isEdn = m.group === 'EDN48';
                return `
                    <div class="oshi-row">
                        <div class="oshi-row-av ${isEdn ? 'edn-av' : 'tlp-av'}" style="background:${isEdn ? 'var(--edn-bg)' : 'var(--tlp-bg)'};color:${isEdn ? 'var(--edn)' : 'var(--tlp)'}">${m.emoji}</div>
                        <div style="flex:1"><h5>${m.name}</h5><p style="font-size:0.65rem;color:var(--text-light)">${m.group}</p></div>
                        ${state.kamiOshi === m.id ? '<span style="font-size:1rem">👑</span>' : ''}
                    </div>
                `;
            }).join('');
    }
    document.getElementById('oshiModal').classList.add('open');
}

function closeOshiModal() {
    document.getElementById('oshiModal').classList.remove('open');
}

// ═══════ MEMBER MODAL ═══════

function findMember(id) { return allMembers.find(m => m.id === id); }

function openMemberModal(id) {
    const m = findMember(id);
    if(!m) return;
    const isEdn = m.group === 'EDN48';
    const isOshi = state.oshi.includes(m.id);
    const isKami = state.kamiOshi === m.id;

    document.getElementById('modalBody').innerHTML = `
        <div class="md-header">
            <div class="md-avatar" style="background:${isEdn ? 'var(--edn-bg)' : 'var(--tlp-bg)'};border:3px solid ${isEdn ? 'var(--edn-light)' : 'var(--tlp-light)'};color:${isEdn ? 'var(--edn)' : 'var(--tlp)'}">${m.emoji}</div>
            <div class="md-name">${m.name}</div>
            <div class="md-realname">${m.real}</div>
        </div>
        <div class="md-details">
            <div class="md-row"><i class="fas fa-user"></i> ชื่อเล่น: ${m.nick}</div>
            <div class="md-row"><i class="fas fa-birthday-cake"></i> อายุ: ${m.age} ปี</div>
            <div class="md-row"><i class="fas fa-users"></i> กลุ่ม: ${m.group} · GEN ${m.gen}</div>
            <div class="md-row"><i class="fab fa-instagram"></i> ${m.ig}</div>
        </div>
        <div class="md-actions">
            <button class="md-btn ${isOshi ? 'oshi-on' : ''}" onclick="toggleOshi('${m.id}');openMemberModal('${m.id}')">❤️ ${isOshi ? 'OSHI ✓' : 'OSHI'}</button>
            <button class="md-btn ${isKami ? 'kami-on' : ''}" onclick="setKamiOshi('${m.id}');openMemberModal('${m.id}')">👑 ${isKami ? 'KAMI ✓' : 'KAMI OSHI'}</button>
        </div>
    `;
    document.getElementById('memberModal').classList.add('open');
}

function closeModal() {
    document.getElementById('memberModal').classList.remove('open');
    // Refresh members list if visible
    const p = pageHistory[pageHistory.length - 1];
    if(p === 'members-edn') renderMembersPage('members-edn');
    if(p === 'members-tlp') renderMembersPage('members-tlp');
}

// ═══════ VOTE MODAL ═══════

let voteAmt = 1;
let voteMid = null;

function openVoteModal(id) {
    const m = findMember(id);
    if(!m) return;
    voteMid = id; voteAmt = 1;
    const isEdn = m.group === 'EDN48';

    document.getElementById('voteModalBody').innerHTML = `
        <div class="vm-header">
            <div class="vm-avatar" style="background:${isEdn ? 'var(--edn-bg)' : 'var(--tlp-bg)'};border:3px solid ${isEdn ? 'var(--edn-light)' : 'var(--tlp-light)'};color:${isEdn ? 'var(--edn)' : 'var(--tlp)'}">${m.emoji}</div>
            <div class="vm-name">Send Star to ${m.name}</div>
        </div>
        <div class="vm-desc">ใช้ STAR เพื่อโหวต</div>
        <div class="vm-amount-row">
            <button class="vm-minus" onclick="chgVote(-1)">−</button>
            <div class="vm-amount" id="vmAmt">1</div>
            <button class="vm-plus" onclick="chgVote(1)">+</button>
        </div>
        <div class="vm-balance" style="text-align:center">Your Stars: <strong style="color:var(--edn)">${state.stars}</strong></div>
        <button class="vm-confirm" onclick="confirmVote()">⭐ Send ${voteAmt} Star</button>
    `;
    document.getElementById('voteModal').classList.add('open');
}

function closeVoteModal() {
    document.getElementById('voteModal').classList.remove('open');
    voteMid = null;
}

function chgVote(d) {
    voteAmt = Math.max(1, Math.min(voteAmt + d, state.stars, 999));
    document.getElementById('vmAmt').textContent = voteAmt;
    const btn = document.querySelector('.vm-confirm');
    if(btn) btn.textContent = `⭐ Send ${voteAmt} Star`;
}

function confirmVote() {
    if(!voteMid) return;
    if(state.stars < voteAmt) { showToast('STAR ไม่เพียงพอ!','error'); return; }
    state.stars -= voteAmt;
    state.votes[voteMid] = (state.votes[voteMid] || 0) + voteAmt;
    save();
    const m = findMember(voteMid);
    showToast(`ส่ง ${voteAmt} Star ให้ ${m.name} สำเร็จ! ⭐`,'success');
    closeVoteModal();
    // Re-render if needed
    const p = pageHistory[pageHistory.length - 1];
    if(p === 'spark') renderSparkPage();
    if(p === 'major-vote') renderVotePage();
    // Update spark scrolls on home pages
    renderSparkScroll('ednSparkScroll');
    renderSparkScroll('tlpSparkScroll');
}

// ═══════ OSHI / KAMI ═══════

function toggleOshi(id) {
    const idx = state.oshi.indexOf(id);
    const m = findMember(id);
    if(idx > -1) {
        state.oshi.splice(idx, 1);
        showToast(`ลบ ${m.name} ออกจาก Oshi แล้ว`,'info');
    } else {
        state.oshi.push(id);
        showToast(`เพิ่ม ${m.name} เป็น Oshi แล้ว! ❤️`,'success');
    }
    save();
}

function setKamiOshi(id) {
    const m = findMember(id);
    if(state.kamiOshi === id) {
        state.kamiOshi = null;
        showToast(`ลบ ${m.name} ออกจาก Kami Oshi`,'info');
    } else {
        state.kamiOshi = id;
        if(!state.oshi.includes(id)) state.oshi.push(id);
        showToast(`ตั้ง ${m.name} เป็น Kami Oshi! 👑`,'success');
    }
    save();
}

// ═══════ REDEEM ═══════

function redeemCode() { _redeem('redeemInput', 'redeemResult'); }
function redeemCodeTlp() { _redeem('redeemInputTlp', 'redeemResultTlp'); }

function _redeem(inputId, resultId) {
    const input = document.getElementById(inputId);
    const result = document.getElementById(resultId);
    const code = input.value.trim().toUpperCase();
    if(!code) { result.className='redeem-result redeem-error'; result.textContent='กรุณากรอก Code!'; return; }
    if(state.usedCodes.includes(code)) { result.className='redeem-result redeem-error'; result.textContent='Code นี้ถูกใช้ไปแล้ว!'; return; }
    const r = redeemCodes[code];
    if(!r) { result.className='redeem-result redeem-error'; result.textContent='Code ไม่ถูกต้อง!'; return; }
    state.stars += r.stars;
    state.tokens += r.tokens;
    state.usedCodes.push(code);
    save();
    let txt = r.msg;
    if(r.stars) txt += ` +${r.stars} Stars`;
    if(r.tokens) txt += ` +${r.tokens} Tokens`;
    result.className = 'redeem-result redeem-success';
    result.textContent = txt;
    showToast('Redeem สำเร็จ! ' + r.msg, 'success');
    input.value = '';
}

// ═══════ SHOP ═══════

function buyItem(name, price) {
    if(state.tokens < price) { showToast(`Token ไม่เพียงพอ! ต้องการ ${price}`,'error'); return; }
    state.tokens -= price;
    save();
    showToast(`ซื้อ ${name} สำเร็จ! 🎉`,'success');
}

// ═══════ PROFILE EDIT ═══════

function editProfile() {
    const name = prompt('ตั้งชื่อใหม่:', document.getElementById('accountName').textContent);
    if(name && name.trim()) {
        document.getElementById('accountName').textContent = name.trim();
        document.getElementById('accountInitial').textContent = name.trim()[0].toUpperCase();
        document.getElementById('accountHandle').textContent = '@' + name.trim().toLowerCase();
        showToast('อัปเดตโปรไฟล์สำเร็จ!','success');
    }
}

// ═══════ CURRENCY UI UPDATE ═══════

function updateCurrencyUI() {
    const ids = ['clubStars','clubStarsTlp','clubTokens','clubTokensTlp','musicTokens','voteStarBalance',
                 'statStars','statTokens','accMenuStars','accMenuTokens'];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if(el) el.textContent = id.includes('token') || id.includes('Token') ? state.tokens : state.stars;
    });
    // Fix: tokens vs stars
    ['clubTokens','clubTokensTlp','musicTokens','accMenuTokens','statTokens'].forEach(id => {
        const el = document.getElementById(id); if(el) el.textContent = state.tokens;
    });
    ['clubStars','clubStarsTlp','voteStarBalance','accMenuStars','statStars'].forEach(id => {
        const el = document.getElementById(id); if(el) el.textContent = state.stars;
    });
}

// ═══════ TOAST ═══════

function showToast(msg, type='info') {
    const c = document.getElementById('toastContainer');
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

// ═══════ BANNER AUTO-SLIDE ═══════

function initBannerSlider(slidesId, dotsId) {
    const slides = document.getElementById(slidesId);
    const dots = document.getElementById(dotsId);
    if(!slides || !dots) return;
    let idx = 0;
    const count = slides.children.length;
    const allDots = dots.querySelectorAll('.dot');

    setInterval(() => {
        idx = (idx + 1) % count;
        slides.scrollTo({ left: slides.children[0].offsetWidth * idx, behavior: 'smooth' });
        allDots.forEach((d,i) => d.classList.toggle('active', i === idx));
    }, 4000);
}

// ═══════ INIT ═══════

function init() {
    // Render home pages
    renderEvents('ednEventList', ednEvents, false);
    renderEvents('tlpEventList', tlpEvents, true);
    renderFansDay('ednFansDayCircles');
    renderFansDay('tlpFansDayCircles');
    renderSparkScroll('ednSparkScroll');
    renderSparkScroll('tlpSparkScroll');

    // Render shops
    renderShop('shopGrid');
    renderShop('shopGridTlp');

    // Banner sliders
    initBannerSlider('ednBannerSlides', 'ednBannerDots');
    initBannerSlider('tlpBannerSlides', 'tlpBannerDots');

    updateCurrencyUI();
}

document.addEventListener('DOMContentLoaded', init);
