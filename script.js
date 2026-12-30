const c=window.CARD;
const $=id=>document.getElementById(id);
const icons={
 save:'<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 16v4h16v-4"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2.2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3l1.5 5-2 1.6a16 16 0 0 0 8.8 8.8l1.6-2z"/>',
 message:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3v-7a8 8 0 1 1 18-4z"/>',
 fax:'<path d="M7 8V3h10v5M6 17H3v-7h18v7h-3M7 14h10v7H7z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 share:'<path d="M12 15V3m-5 5 5-5 5 5"/><path d="M5 12v9h14v-9"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
 qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM19 13h2v3"/>',
 link:'<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+(icons[k]||icons.link)+'</svg>';}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
for(const [id,v] of Object.entries({name:c.name,english:c.englishName,organization:c.organization,role:c.title}))$(id).textContent=v||'';
$('portrait').src=c.portrait;$('portrait').alt=c.name+' 만화풍 프로필';
$('call-action').href='tel:'+c.mobile.replace(/[^+\d]/g,'');
$('sms-action').href='sms:'+c.mobile.replace(/[^+\d]/g,'');
$('email-action').href='mailto:'+c.email;
function row(label,value,href,external=false){
 if(!value)return;
 const el=document.createElement(href?'a':'div');el.className='contact-row';
 if(href){el.href=href;if(external){el.target='_blank';el.rel='noopener noreferrer';}}
 const l=document.createElement('span');l.className='row-label';l.textContent=label;
 const v=document.createElement('span');v.className='row-value';v.textContent=value;
 el.append(l,v);if(href){const a=document.createElement('span');a.className='row-arrow';a.textContent='↗';a.setAttribute('aria-hidden','true');el.append(a);}
 $('detail-list').append(el);
}
row('휴대폰',c.mobile,'tel:'+c.mobile.replace(/[^+\d]/g,''));
row('연구실 전화',c.phone,'tel:'+c.phone.replace(/[^+\d]/g,''));
row('연구실 팩스',c.fax);
row('이메일',c.email,'mailto:'+c.email);
row('연구실',c.office);
row('학과 홈페이지','경운대학교 작업치료학과',c.website,true);
(c.links||[]).forEach(x=>row(x.label,x.url,x.url,true));
const url=new URL('./',location.href).href;
function status(msg){$('status').textContent=msg;}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);status('주소를 복사했습니다.');}catch{const t=document.createElement('textarea');t.value=url;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();status(ok?'주소를 복사했습니다.':'주소를 복사할 수 없습니다.');}};
$('share').onclick=async()=>{if(navigator.share){try{await navigator.share({title:c.name+' 교수 온라인 명함',url});}catch(e){if(e.name!=='AbortError')$('copy').click();}}else $('copy').click();};
$('qr-open').onclick=()=>{try{CardQR.draw($('qr-canvas'),url);$('qr-save').href=$('qr-canvas').toDataURL('image/png');$('qr-dialog').showModal();}catch(e){status(e.message);}};
$('close').onclick=()=>$('qr-dialog').close();
$('qr-dialog').addEventListener('click',e=>{if(e.target===$('qr-dialog'))$('qr-dialog').close();});

