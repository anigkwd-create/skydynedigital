// skydynedigital WhatsApp number with country code, digits only (e.g. 91XXXXXXXXXX). Empty = copy/download only.
const WHATSAPP='918104717008';
const $=s=>document.querySelector(s),dialog=$('dialog'),form=$('form'),service=$('#service'),result=$('#result');
const offers=[
['Web Design','Responsive websites, Google Business Profile setup, online stores and landing pages with clear paths to enquiry or purchase.','M3 4h26v23H3z M3 10h26M7 7h1m3 0h1 M13 15l-4 4 4 4m6-8 4 4-4 4'],
['Brand Identity','Logos, colour palettes, typography and guidelines that keep your brand consistent across channels.','M5 27l4-17 17 17z M9 10l12-6 7 7-5 12M5 27l9-9 M14 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
['Digital Marketing','Search and social ads, creative testing and conversion tracking for leads and sales.','M3 14h7l16-8v20l-16-7H3z M10 14v5M6 19l3 9h5l-3-8 M29 14v4'],
['AI Automation','Enquiry routing, customer FAQs and follow-up workflows that reduce repetitive work for your team.','M13 5Q14 16 25 17Q14 18 13 29Q12 18 1 17Q12 16 13 5Z M25 1Q25 7 31 7Q25 7 25 13Q25 7 19 7Q25 7 25 1Z']];
offers.forEach(([title,desc,path],i)=>{
service.add(new Option(title,title));
const card=document.createElement('button');card.className='card';
card.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+path+'"/></svg><h3>'+title+'</h3><p>'+desc+'</p><b>Start a brief ↗</b>';
card.onclick=()=>openBrief(i);$('#cards').append(card)});
service.add(new Option('Multiple services / Unsure'));
function openBrief(i){service.selectedIndex=i;result.textContent='';dialog.showModal()}
document.querySelectorAll('[data-start]').forEach(btn=>btn.onclick=()=>openBrief(4));
$('#close').onclick=()=>dialog.close();
function brief(){return ['Skydynedigital project brief',form.elements.company.value,service.value,form.elements.goal.value].join('\n')}
form.oninput=()=>result.textContent='';
if(WHATSAPP){$('#send').textContent='Send on WhatsApp';$('#note').textContent='Opens WhatsApp with your brief ready to send.'}
form.onsubmit=async e=>{e.preventDefault();if(WHATSAPP){window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(brief()),'_blank','noopener');return}try{await navigator.clipboard.writeText(brief());result.textContent='Brief copied. Paste it into your preferred messaging app.'}catch{result.textContent='Clipboard unavailable. Download your brief instead.'}};
$('#download').onclick=()=>{if(!form.reportValidity())return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([brief()],{type:'text/plain'}));a.download='skydynedigital-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
function toggleMenu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==$('#menu'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
function highlight(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')))}
window.onhashchange=highlight;highlight()
