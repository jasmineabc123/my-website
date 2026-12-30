const el = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let companies = [];
function safeLink(value){try{const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(label,value){let url=value&&safeLink(value);return url?`<p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></p>`:`<p>${esc(label)}：準備中</p>`}
function render(){const q=el('search').value.trim().toLowerCase(),cat=el('category').value;const matches=companies.filter(c=>(!cat||c.category===cat)&&[c.name,c.product,c.description,c.certification].join(' ').toLowerCase().includes(q));el('cards').innerHTML=matches.map((c,i)=>{let image=c.image&&safeLink(c.image);return `<article class="card">${image?`<img src="${esc(image)}" alt="${esc(c.product||c.name)}" style="width:100%;height:180px;object-fit:contain">`:'<div style="height:120px;display:grid;place-items:center;background:#fff4f7;color:#8e7881">画像準備中</div>'}<small>${esc(c.category)}</small><h3>${esc(c.name)}</h3><p>${esc(c.product)}</p><button type="button" data-detail="${esc(c.id)}">詳細を見る</button></article>`}).join('')||'<p>該当する企業はありません。</p>'}
function showDetail(id){const c=companies.find(x=>String(x.id)===id);if(!c)return;let d=el('companyDetail');if(!d){d=document.createElement('dialog');d.id='companyDetail';d.style.cssText='max-width:650px;width:90%;border:1px solid #eedee5;border-radius:14px;padding:24px';document.body.appendChild(d)}let image=c.image&&safeLink(c.image);d.innerHTML=`<button type="button" data-close style="float:right">閉じる</button><h2>${esc(c.name)}</h2><p>${esc(c.category)}</p>${image?`<img src="${esc(image)}" alt="${esc(c.product||c.name)}" style="width:100%;max-height:320px;object-fit:contain">`:''}<h3>${esc(c.product)}</h3><p>${esc(c.description||'製品情報は準備中です。')}</p><p>認証：${esc(c.certification||'準備中')}</p>${link('ホームページ',c.website)}${link('カタログ',c.catalog)}`;d.querySelector('[data-close]').onclick=()=>d.close();d.showModal()}
el('cards').addEventListener('click',e=>{let b=e.target.closest('[data-detail]');if(b)location.href='company.html?id='+encodeURIComponent(b.dataset.detail)});el('search').addEventListener('input',render);el('category').addEventListener('change',render);
const meetingPanel=el('meeting').querySelector('.panel');
function updateMeetingSession(){
  meetingPanel.replaceChildren();
  if(!window.kexpoMeeting || !window.kexpoMeeting.isLoggedIn()){
    const note=document.createElement('p'); note.textContent='商談申請には、ページ上部のログインボタンからログインしてください。'; meetingPanel.appendChild(note); return;
  }
  const frame=document.createElement('iframe');frame.title='商談申請';frame.src='meeting-ui.html?v=20261230-design-2';frame.style.cssText='width:100%;height:1200px;border:0;display:block';meetingPanel.appendChild(frame);
}
window.addEventListener('kexpo-session-change',updateMeetingSession);
window.addEventListener('load',updateMeetingSession);

function showPage(){const pages=['home','registration','directory','meeting','contact'];const requested=location.hash.slice(1);const current=pages.includes(requested)?requested:'home';pages.forEach(id=>{el(id).hidden=id!==current});window.scrollTo(0,0)}
window.addEventListener('hashchange',showPage);showPage();
fetch('tokyo-companies.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('failed');return r.json()}).then(data=>{if(!Array.isArray(data))throw Error('invalid');companies=data;render()}).catch(()=>{el('cards').textContent='企業情報を読み込めませんでした。時間をおいて再度お試しください。'});
