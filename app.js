const el = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let companies = [];
function safeLink(value){try{const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(label,value){let url=value&&safeLink(value);return url?`<p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></p>`:`<p>${esc(label)}：準備中</p>`}
const pageSize=12;let currentPage=1;
function render(){
  const q=el('search').value.trim().toLowerCase(),cat=el('category').value;
  const matches=companies.filter(c=>(!cat||c.category===cat)&&[c.name,c.product,c.description,c.certification].join(' ').toLowerCase().includes(q));
  const totalPages=Math.max(1,Math.ceil(matches.length/pageSize));currentPage=Math.min(Math.max(currentPage,1),totalPages);
  const start=(currentPage-1)*pageSize,displayed=matches.slice(start,start+pageSize);
  el('directory-count').textContent=matches.length ? matches.length+'社中 '+(start+1)+'–'+(start+displayed.length)+'社を表示' : '該当する企業はありません。';
  const categoryClass={'食品':'food','ビューティー':'beauty','生活用品':'lifestyle'};
  el('cards').innerHTML=displayed.map(c=>{const image=c.image&&safeLink(c.image);const kind=categoryClass[c.category]||'other';return `<article class="card directory-card">${image?`<img src="${esc(image)}" alt="${esc(c.product||c.name)}" class="directory-image">`:'<div class="directory-placeholder">画像準備中</div>'}<div class="directory-card-body"><span class="directory-category directory-category-${kind}">${esc(c.category)}</span><h3>${esc(c.name)}</h3><p class="directory-product">${esc(c.product)}</p><button type="button" data-detail="${esc(c.id)}">詳細を見る</button></div></article>`}).join('');
  const pager=el('directory-pagination');pager.replaceChildren();pager.hidden=totalPages<=1;if(totalPages<=1)return;
  function add(label,page,disabled,active){const button=document.createElement('button');button.type='button';button.textContent=label;button.disabled=disabled;if(active)button.setAttribute('aria-current','page');button.addEventListener('click',()=>{currentPage=page;render();el('directory-list-top').scrollIntoView({behavior:window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});pager.appendChild(button)}
  add('前へ',currentPage-1,currentPage===1,false);for(let n=1;n<=totalPages;n++)add(String(n),n,false,n===currentPage);add('次へ',currentPage+1,currentPage===totalPages,false);
}
function showDetail(id){const c=companies.find(x=>String(x.id)===id);if(!c)return;let d=el('companyDetail');if(!d){d=document.createElement('dialog');d.id='companyDetail';d.style.cssText='max-width:650px;width:90%;border:1px solid #eedee5;border-radius:14px;padding:24px';document.body.appendChild(d)}let image=c.image&&safeLink(c.image);d.innerHTML=`<button type="button" data-close style="float:right">閉じる</button><h2>${esc(c.name)}</h2><p>${esc(c.category)}</p>${image?`<img src="${esc(image)}" alt="${esc(c.product||c.name)}" style="width:100%;max-height:320px;object-fit:contain">`:''}<h3>${esc(c.product)}</h3><p>${esc(c.description||'製品情報は準備中です。')}</p><p>認証：${esc(c.certification||'準備中')}</p>${link('ホームページ',c.website)}${link('カタログ',c.catalog)}`;d.querySelector('[data-close]').onclick=()=>d.close();d.showModal()}
el('cards').addEventListener('click',e=>{let b=e.target.closest('[data-detail]');if(b)location.href='company.html?v=20261231-all-detail-1&id='+encodeURIComponent(b.dataset.detail)});el('search').addEventListener('input',()=>{currentPage=1;render()});el('category').addEventListener('change',()=>{currentPage=1;render()});
const meetingPanel=el('meeting').querySelector('.panel');
function updateMeetingSession(){
  meetingPanel.replaceChildren();
  if(!window.kexpoMeeting || !window.kexpoMeeting.isLoggedIn()){
    const note=document.createElement('p'); note.textContent='商談申請には、ページ上部のログインボタンからログインしてください。'; meetingPanel.appendChild(note); return;
  }
  const frame=document.createElement('iframe');frame.title='商談申請';frame.src='meeting-ui.html?v=20261231-schedule-design-2';frame.style.cssText='width:100%;height:1200px;border:0;display:block';meetingPanel.appendChild(frame);
}
window.addEventListener('kexpo-session-change',updateMeetingSession);
window.addEventListener('load',updateMeetingSession);

function showPage(){const pages=['home','registration','directory','meeting','contact'];const requested=location.hash.slice(1);const current=pages.includes(requested)?requested:'home';pages.forEach(id=>{el(id).hidden=id!==current});window.scrollTo(0,0)}
window.addEventListener('hashchange',showPage);showPage();
fetch('tokyo-companies.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('failed');return r.json()}).then(data=>{if(!Array.isArray(data))throw Error('invalid');companies=data;render()}).catch(()=>{el('cards').textContent='企業情報を読み込めませんでした。時間をおいて再度お試しください。'});
