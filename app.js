(function(){
'use strict';
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
var toastT;
function toast(msg){ var t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(function(){t.hidden=true;}, 3500); }

var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var docs = [
 {d:'2026-12-09', type:'agenda', title:'Town Board Meeting Agenda', body:'Regular Town Board meeting agenda for December 9, 2026.'},
 {d:'2026-11-17', type:'agenda', title:'Town Board Meeting & Work Session Agenda (Nov 17 & 18)', body:'Agenda for the Town Board meeting and work session held November 17 and 18, 2026.'},
 {d:'2026-11-16', type:'planning', title:'Planning Commission Meeting Agenda', body:'Planning Commission agenda for November 16, 2026. The Planning Commission meets the third Tuesday of every month at 5:00 p.m. at Town Hall.'},
 {d:'2026-11-05', type:'notice', sub:'hearing', title:'Public Hearing: Town Budget Agenda', body:'Notice and agenda for the public hearing on the Town budget, November 5, 2026.'},
 {d:'2026-11-05', type:'agenda', title:'Town Board Meeting Agenda', body:'Regular Town Board meeting agenda for November 5, 2026.'},
 {d:'2026-10-23', type:'notice', title:'Emergency Meeting: Emergency Declaration', body:'Emergency Town Board meeting regarding the Emergency Disaster Declaration, October 23, 2026.'},
 {d:'2026-10-14', type:'agenda', title:'Town Board Meeting Agenda', body:'Regular Town Board meeting agenda for October 14, 2026.'},
 {d:'2026-10-14', type:'notice', sub:'hearing', title:'Notice of Public Hearing & Public Hearing Agenda', body:'Public hearing notice and agenda for October 14, 2026.'},
 {d:'2026-10-06', type:'agenda', title:'Special Board Meeting & Work Session Agenda', body:'Special Board meeting and work session agenda, October 6, 2026.'},
 {d:'2026-09-15', type:'planning', title:'Planning Commission Meeting Agenda', body:'Planning Commission agenda for September 15, 2026.'},
 {d:'2026-09-09', type:'notice', sub:'hearing', title:'Public Hearing: Entertainment Overlay District', body:'Public hearing agenda regarding the Entertainment Overlay District, September 9, 2026.'},
 {d:'2026-09-09', type:'agenda', title:'Town Board Meeting Agenda', body:'Regular Town Board meeting agenda for September 9, 2026.'},
 {d:'2026-08-18', type:'planning', title:'Planning Commission Meeting — Cancelled', cancelled:true, body:'The August 18, 2026 Planning Commission meeting was cancelled.'},
 {d:'2026-07-08', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the July 8, 2026 Town Board meeting.'},
 {d:'2026-06-10', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the June 10, 2026 Town Board meeting.'},
 {d:'2026-05-13', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the May 13, 2026 Town Board meeting.'},
 {d:'2026-04-08', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the April 8, 2026 Town Board meeting.'},
 {d:'2026-03-11', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the March 11, 2026 Town Board meeting.'},
 {d:'2026-02-11', type:'minutes', title:'Town Board Meeting Minutes', body:'Approved minutes of the February 11, 2026 Town Board meeting.'},
 {d:'2025-07-15', type:'planning', sub:'minutes', title:'Planning Commission Meeting Minutes', body:'Planning Commission minutes for July 15, 2025.'},
 {d:'2025-06-17', type:'planning', sub:'minutes', title:'Planning Commission Meeting Minutes', body:'Planning Commission minutes for June 17, 2025.'},
 {d:'2025-10-21', type:'planning', title:'Planning Commission Meeting Agenda', body:'Planning Commission agenda for October 21, 2025.'},
 {d:'2025-08-19', type:'planning', title:'Planning Commission Meeting Agenda', body:'Planning Commission agenda for August 19, 2025.'}
];
var events = [
 {d:'2027-01-13', time:'6:00–8:00 pm', cat:'board', title:'Town Board Meeting', where:'Town Hall, 140 Spruce Street · Zoom available'},
 {d:'2027-01-19', time:'5:00 pm', cat:'planning', title:'Planning Commission Meeting', where:'Town Hall, 140 Spruce Street · Regular third-Tuesday schedule'},
 {d:'2027-02-10', time:'6:00–8:00 pm', cat:'board', title:'Town Board Meeting', where:'Town Hall, 140 Spruce Street · Zoom available'},
 {d:'2027-02-16', time:'5:00 pm', cat:'planning', title:'Planning Commission Meeting', where:'Town Hall, 140 Spruce Street · Regular third-Tuesday schedule'},
 {d:'2027-03-10', time:'6:00–8:00 pm', cat:'board', title:'Town Board Meeting', where:'Town Hall, 140 Spruce Street · Zoom available'},
 {d:'2027-04-14', time:'6:00–8:00 pm', cat:'board', title:'Town Board Meeting', where:'Town Hall, 140 Spruce Street · Zoom available'},
 {d:'2027-05-12', time:'6:00–8:00 pm', cat:'board', title:'Town Board Meeting', where:'Town Hall, 140 Spruce Street · Zoom available'},
 {d:'2027-01-23', time:'9:00 am–1:00 pm', cat:'community', title:'Rio Grande County Museum Winter Open Hours', where:'580 Oak Street, Del Norte · San Luis Valley heritage exhibits'},
 {d:'2027-02-06', time:'10:00 am–2:00 pm', cat:'community', title:'Del Norte Trails & Riverfront Community Meetup', where:'Town Park & Rio Grande Riverfront · Community trail updates & volunteer info'}
];
var forms = [
 ['Board Meeting Agenda Request Form', false],
 ['Door to Door Peddlers Application', true],
 ['Conditional Use Permit Application', true],
 ['Land Variance and Appeals Application', true],
 ['Recreational Special Events Permit Request', true],
 ['Storage / Shipping Container Permit Application', true],
 ['Zoning Verification Application for Building Permit', true],
 ['Short Procedure Subdivision Application', true],
 ['Subdivision Preliminary Checklist', false],
 ['Short Term Rental Use Approval Application', false],
 ['Fence Affidavit Approval Application Form', false],
 ['Business License Application', false],
 ['Floodplain Permit Application', false],
 ['Sign Permit Application', true, true]
];
var board = [
 ['Shelly Burnett','Mayor'],['Micah Reynolds','Mayor Pro-tem'],['Keith Mendeke','Trustee'],
 ['Louie Velasquez','Trustee'],['Danielle Sondrol','Trustee'],['Andrew Velasquez','Trustee'],['Stephen Coleman','Trustee']
];
var depts = [
 ['Town Administrator / Town Clerk','Bernadette Martinez','719-657-2708','Records custodian, liquor licensing, elections, Board minutes.'],
 ['Town Treasurer','Eric Saavedra','719-657-2708','Accounts payable and receivable, payroll, financial reporting and budget.'],
 ['Public Works','Kevin Larimore · 150 Oak Street','719-657-3114','Streets, snow removal, water and sewer. After hours: 719-850-9911.'],
 ['Del Norte Police Department','Chief Frank Archuleta · 525 Grand Ave','719-657-2600','Non-emergency: 719-589-0810. Call 911 for emergencies.'],
 ['Del Norte Fire Protection District','Fire Chief Adelmo Trujillo · 790 Grand Ave','719-657-3622','100% volunteer department serving Del Norte since 1892.'],
 ['Municipal Court','Judge Barbara Zollars · Court Clerk Nineah Martinez','719-657-2708','Town Hall, second door. Court fees payable online at colorado.gov/payment/delnorte.'],
 ['Cemetery','Town Hall','719-657-2708','Burial information; a minimum of three days is required for burials.'],
 ['Rio Grande County Building Department','Building permits','719-657-9472','The County issues building permits for Del Norte.'],
 ['Planning Commission Board','Meets third Tuesday, 5:00 p.m. at Town Hall','719-657-2708','Five members including the Mayor and a Board Trustee as ex officio members.']
];
var faqs = [
 ['How do I pay my water and sewer bill?','Pay online through the Colorado State Government payment site (select “Town of Del Norte Utility Payment”), in person at the Town Hall window, or by mail to Town of Del Norte, P.O. Box 249, Del Norte, CO 81132. The Town is not affiliated with DOXO.com.'],
 ['When does the Town Board meet?','Town Board meetings are held the second Wednesday of every month at 6:00 pm at Town Hall, and can be joined on Zoom.'],
 ['Where do I get a building permit?','The Town of Del Norte does not issue building permits. Contact the Rio Grande County Department of Building Safety at 719-657-9472.'],
 ['Who do I call for a water or sewer emergency after hours?','Call 719-850-9911 after hours and on weekends.'],
 ['What are the watering days?','Addresses north of Hwy 160: Monday, Wednesday and Saturday. South of Hwy 160: Tuesday, Thursday and Sunday. Watering times are 6–10 a.m. and 6–10 p.m. Fridays are reserved for Town parks.'],
 ['How do I request public records?','The Town Clerk is the Records Custodian. Visit Town Hall during normal business hours to request to view or receive copies of records.'],
 ['How do I get on a Town Board meeting agenda?','Use the Town of Del Norte Board Meeting Agenda Request Form, listed in the Permits, Forms & Utilities section of this site, or call the Town Clerk’s office at 719-657-2708.']
];

function fmtDate(d){ var p=d.split('-'); return {mon:M[+p[1]-1], day:+p[2], year:p[0], long:M[+p[1]-1]+' '+(+p[2])+', '+p[0]}; }
function typeLabel(x){ if(x.cancelled) return ['cancel','Cancelled']; if(x.type==='planning') return ['agenda', x.sub==='minutes'?'PC Minutes':'Planning Commission']; if(x.type==='minutes') return ['minutes','Minutes']; if(x.type==='notice') return [x.sub==='hearing'?'hearing':'notice', x.sub==='hearing'?'Public Hearing':'Public Notice']; return ['agenda','Agenda']; }

var docType='all', docYear='2026', docLimit=6;
function renderDocs(){
  var list = docs.filter(function(x){ return (docType==='all'||x.type===docType||(docType==='minutes'&&x.sub==='minutes')) && (docYear==='all'||x.d.slice(0,4)===docYear); })
                 .sort(function(a,b){ return b.d.localeCompare(a.d); });
  var ul=$('#docList'), total=list.length;
  var more=$('#docMore');
  if(more){ more.hidden = total<=6; more.textContent = docLimit<total ? 'Show all '+total+' documents' : 'Show fewer documents'; more.setAttribute('aria-expanded', String(docLimit>=total)); }
  list=list.slice(0, docLimit);
  ul.innerHTML = list.length ? list.map(function(x){
    var f=fmtDate(x.d), t=typeLabel(x), idx=docs.indexOf(x);
    return '<li class="doc" id="doc-'+idx+'"><div class="date" aria-hidden="true"><span>'+f.mon+'</span><b>'+f.day+'</b><span>'+f.year+'</span></div>'+
      '<div><h3>'+esc(x.title)+'</h3><div class="meta"><span class="badge '+t[0]+'">'+t[1]+'</span><span><time datetime="'+x.d+'">'+f.long+'</time></span><span>PDF · posted by Town Clerk</span></div></div>'+
      '<div class="doc-actions"><button type="button" data-doc="'+idx+'" aria-haspopup="dialog">Summary<span class="sr-only"> of '+esc(x.title)+', '+f.long+'</span></button>'+
      '<a href="https://www.delnortecolorado.com/minutes-agendas/" aria-label="Open PDF of '+esc(x.title)+', '+f.long+' (current Town site)">PDF</a></div></li>';
  }).join('') : '<li class="empty">No documents match these filters. Try “All years” or another type.</li>';
  $('#docStatus').textContent = 'Showing ' + list.length + ' of ' + total + ' documents.';
}
$$('.chip[data-type]').forEach(function(b){ b.addEventListener('click', function(){
  docType=b.dataset.type; $$('.chip[data-type]').forEach(function(o){ o.setAttribute('aria-pressed', String(o===b)); }); renderDocs();
}); });
$('#yearFilter').addEventListener('change', function(e){ docYear=e.target.value; renderDocs(); });
renderDocs();
$('#docMore').addEventListener('click', function(){ docLimit = docLimit<100 ? 100 : 6; renderDocs(); });
$$('.chip[data-type]').forEach(function(b){ b.addEventListener('click', function(){ docLimit=6; renderDocs(); }); });
$('#yearFilter').addEventListener('change', function(){ docLimit=6; renderDocs(); });

var dlg=$('#docDialog'), dlgOpener=null;
document.addEventListener('click', function(e){
  var b=e.target.closest('[data-doc]');
  if(b){ var x=docs[+b.dataset.doc], f=fmtDate(x.d), t=typeLabel(x);
    $('#docDlgTitle').textContent=x.title;
    $('#docDlgMeta').textContent=t[1]+' · '+f.long+' · PDF document';
    $('#docDlgBody').innerHTML='<p>'+esc(x.body)+'</p><p>This HTML summary gives screen-reader and mobile users the key facts without opening the PDF. On the live site, staff can add a short summary when uploading each document, and PDFs are checked for accessibility before posting.</p><p><a class="btn btn-outline" href="https://www.delnortecolorado.com/minutes-agendas/">Find this document on the current Town site</a></p>';
    dlgOpener=b;
    dlg.showModal();
  }
  if(e.target.closest('[data-close]')){ e.target.closest('dialog').close(); }
});

var evCat='all';
function renderEvents(){
  var list=events.filter(function(x){ return evCat==='all'||x.cat===evCat; });
  $('#eventList').innerHTML=list.map(function(x){
    var cal = x.d ? (function(){var f=fmtDate(x.d); return '<div class="cal" aria-hidden="true"><span>'+f.mon.toUpperCase()+'</span><b>'+f.day+'</b></div>';})() : '<div class="cal" aria-hidden="true"><span>AREA</span><b>&#9733;</b></div>';
    var when = x.d ? '<time datetime="'+x.d+'">'+fmtDate(x.d).long+'</time> · '+x.time : '';
    var label = {board:'Town Board', planning:'Planning', community:'Community Events'}[x.cat];
    return '<li class="ev"><div class="when">'+cal+'<div><span class="badge">'+label+'</span><div style="font-size:.88rem;color:var(--muted)">'+when+'</div></div></div>'+
      '<h3>'+esc(x.title)+'</h3><p>'+esc(x.where)+'</p>'+'</li>';
  }).join('');
  $('#evStatus').textContent=list.length+' event'+(list.length===1?'':'s')+' shown.';
}
$$('.chip[data-ev]').forEach(function(b){ b.addEventListener('click', function(){
  evCat=b.dataset.ev; $$('.chip[data-ev]').forEach(function(o){ o.setAttribute('aria-pressed', String(o===b)); }); renderEvents();
}); });
renderEvents();

function renderForms(q){
  q=(q||'').toLowerCase();
  var list=forms.filter(function(f){ return f[0].toLowerCase().indexOf(q)>-1; });
  $('#formList').innerHTML=list.length ? list.map(function(f){
    return '<li><b>Town of Del Norte '+esc(f[0])+'</b><div class="row">'+
      (f[2]?'':'<a href="https://www.delnortecolorado.com/forms/" aria-label="Printable PDF: download '+esc(f[0])+' (PDF)">Printable PDF</a>')+
      (f[1]?'<a href="https://www.delnortecolorado.com/forms/" aria-label="Fill online: '+esc(f[0])+'">Fill online</a>':'')+'</div></li>';
  }).join('') : '<li class="empty">No forms match “'+esc(q)+'”.</li>';
  $('#formStatus').textContent=list.length+' form'+(list.length===1?'':'s')+' shown.';
}
$('#formFilter').addEventListener('input', function(e){ renderForms(e.target.value); });
renderForms('');

$('#boardList').innerHTML=board.map(function(p){
  var ini=p[0].split(' ').map(function(w){return w[0];}).join('');
  return '<li class="person"><div class="avatar" aria-hidden="true">'+ini+'</div><b>'+p[0]+'</b><span>'+p[1]+'</span><a href="https://www.delnortecolorado.com/town-board/" aria-label="Contact via Town Hall: '+p[0]+' on the Town Board page">Contact via Town Hall</a></li>';
}).join('');
$('#deptGrid').innerHTML=depts.map(function(d){
  return '<div class="dept"><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><p><a href="tel:'+d[2].replace(/\D/g,'')+'">'+d[2]+'</a></p><p style="color:var(--muted)">'+esc(d[3])+'</p></div>';
}).join('');
$('#faqList').innerHTML=faqs.map(function(f,i){
  return '<div class="acc"><h3><button type="button" id="faqBtn'+i+'" aria-expanded="false" aria-controls="faqPanel'+i+'"><span>'+esc(f[0])+'</span><span class="pm" aria-hidden="true">+</span></button></h3><div class="panel" id="faqPanel'+i+'" role="region" aria-labelledby="faqBtn'+i+'" hidden><p>'+esc(f[1])+'</p></div></div>';
}).join('');
$$('.acc button').forEach(function(b){ b.addEventListener('click', function(){
  var open=b.getAttribute('aria-expanded')==='true'; b.setAttribute('aria-expanded', String(!open)); $('#'+b.getAttribute('aria-controls')).hidden=open;
}); });

var index = [];
docs.forEach(function(x,i){ index.push({t:x.title+' — '+fmtDate(x.d).long, c:typeLabel(x)[1]+' document', h:'#doc-'+i, k:x.title+' '+x.type+' agenda minutes notice hearing planning '+x.d, doc:i}); });
events.forEach(function(x){ if(x.d) index.push({t:x.title+' — '+fmtDate(x.d).long, c:'Calendar event · '+x.time, h:'#events', k:x.title+' meeting calendar event '+x.cat}); });
forms.forEach(function(f){ index.push({t:f[0], c:'Permit / form', h:'#services', k:f[0]+' permit form application license'}); });
board.forEach(function(p){ index.push({t:p[0]+', '+p[1], c:'Town Board', h:'#government', k:p[0]+' '+p[1]+' town board trustee mayor council'}); });
depts.forEach(function(d){ index.push({t:d[0], c:d[1]+' · '+d[2], h:'#departments', k:d[0]+' '+d[1]+' '+d[3]+' department staff contact'}); });
faqs.forEach(function(f,i){ index.push({t:f[0], c:'FAQ', h:'#faq', k:f[0]+' '+f[1], faq:i}); });
[
 ['Pay Utilities Online','Water & sewer bill payment via Colorado.gov','#utilities','pay utility water bill sewer payment doxo online'],
 ['Utility Rates','Water and sewer rate schedule','#utilities','water rates sewer rates fees'],
 ['Watering Days & Town Notices','Watering schedule, mosquito and weed policies','#notices','watering days notice mosquito weed'],
 ['Contact & Directions to Town Hall','140 Spruce Street, Del Norte, CO 81132 · 719-657-2708','#contact','contact town hall directions address phone hours report issue'],
 ['Report an Issue to Public Works','Streets, snow, water and sewer problems','#contact','report issue problem public works snow pothole'],
 ['Employment Opportunities','Current openings and applications','#employment','job employment careers treasurer police'],
 ['Starting a Business in Del Norte','Business license and small business resources','#econ','business economic development license chamber'],
 ['Parks, Riverfront & Trails','Riverfront project, Elephant Rocks, Del Norte Trails','#parks','parks recreation trails riverfront riverwalk elephant rocks attractions'],
 ['Accessibility Statement & Feedback','WCAG 2.1 AA and Colorado HB21-1110','#accessibility','accessibility ada hb21 wcag disability'],
 ['Municipal Court','Court dates, clerk and fee payments','#departments','court citation fees judge'],
 ['Ordinances & Municipal Code','2026 ordinances 784–788','#notices','ordinance resolution municipal code'],
 ['Emergency Alerts','Urgent announcements and after-hours emergency numbers','#notices','emergency alert urgent snow water']
].forEach(function(p){ index.push({t:p[0], c:p[1], h:p[2], k:p[3]+' '+p[0]+' '+p[1]}); });

var input=$('#siteSearch'), box=$('#searchResults'), list=$('#searchList'), count=$('#searchCount');
function highlight(text, terms){
  var out=esc(text);
  terms.forEach(function(t){ if(!t) return; var re=new RegExp('('+t.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&')+')','ig'); out=out.replace(re,'<mark>$1</mark>'); });
  return out;
}
function doSearch(){
  var q=input.value.trim().toLowerCase();
  if(!q){ box.hidden=true; return; }
  var terms=q.split(/\s+/);
  var hits=index.map(function(it){ var hay=(it.t+' '+it.k).toLowerCase(); var score=0; terms.forEach(function(t){ if(hay.indexOf(t)>-1) score+= it.t.toLowerCase().indexOf(t)>-1?2:1; }); return {it:it, s:score}; })
    .filter(function(h){ return h.s>=terms.length; }).sort(function(a,b){ return b.s-a.s; }).slice(0,8);
  count.textContent = hits.length ? hits.length+' result'+(hits.length===1?'':'s')+' for “'+input.value.trim()+'”' : 'No results for “'+input.value.trim()+'”. Try “water”, “permit”, or “meeting”.';
  list.innerHTML=hits.map(function(h){ var it=h.it; return '<li><a href="'+it.h+'"'+(it.doc!==undefined?' data-opendoc="'+it.doc+'"':'')+(it.faq!==undefined?' data-openfaq="'+it.faq+'"':'')+'><b>'+highlight(it.t,terms)+'</b><small>'+esc(it.c)+'</small></a></li>'; }).join('');
  box.hidden=false;
}
input.addEventListener('input', doSearch);
input.addEventListener('focus', function(){ if(input.value.trim()) doSearch(); });
input.addEventListener('keydown', function(e){
  if(e.key==='Escape'){ box.hidden=true; }
  if(e.key==='ArrowDown' && !box.hidden){ var a=$('a', list); if(a){ e.preventDefault(); a.focus(); } }
  if(e.key==='Enter'){ e.preventDefault(); var a2=$('a', list); if(a2 && !box.hidden) a2.click(); }
});
list.addEventListener('keydown', function(e){
  var links=$$('a', list), i=links.indexOf(document.activeElement);
  if(e.key==='ArrowDown' && i<links.length-1){ e.preventDefault(); links[i+1].focus(); }
  if(e.key==='ArrowUp'){ e.preventDefault(); if(i>0) links[i-1].focus(); else input.focus(); }
  if(e.key==='Escape'){ box.hidden=true; input.focus(); }
});
$('#searchBtn').addEventListener('click', function(){ doSearch(); input.focus(); });
$$('.chips button[data-q]').forEach(function(b){ b.addEventListener('click', function(){ input.value=b.dataset.q; doSearch(); input.focus(); }); });
list.addEventListener('click', function(e){
  var a=e.target.closest('a'); if(!a) return;
  box.hidden=true;
  if(a.dataset.opendoc!==undefined){ docLimit=100; docType='all'; docYear='all'; $('#yearFilter').value='all'; $$('.chip[data-type]').forEach(function(o){ o.setAttribute('aria-pressed', String(o.dataset.type==='all')); }); renderDocs(); }
  if(a.dataset.openfaq!==undefined){ var fb=$('#faqBtn'+a.dataset.openfaq); if(fb.getAttribute('aria-expanded')==='false') fb.click(); }
  var target=$(a.getAttribute('href')); if(target){ setTimeout(function(){ if(!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1'); target.focus({preventScroll:true}); }, 50); }
});
dlg.addEventListener('close', function(){ if(dlgOpener && document.contains(dlgOpener)) dlgOpener.focus(); dlgOpener=null; });
document.addEventListener('click', function(e){ if(!e.target.closest('.search')) box.hidden=true; });
$('#searchJump').addEventListener('click', function(){ input.scrollIntoView({block:'center'}); input.focus(); });

var banner=$('#alertBanner'), toggle=$('#alertToggle');
function setAlert(on){ banner.hidden=!on; toggle.setAttribute('aria-pressed', String(on)); toggle.textContent = on ? 'Demo: Hide Alert Banner' : 'Demo: Preview Alert Banner'; }
toggle.addEventListener('click', function(){ setAlert(banner.hidden); });
$('#alertClose').addEventListener('click', function(){ setAlert(false); toggle.focus(); });

var menuBtn=$('#menuBtn'), nav=$('#mainNav');
menuBtn.addEventListener('click', function(){ var open=nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(open)); });
nav.addEventListener('click', function(e){ if(e.target.closest('a')){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); } });
nav.addEventListener('keydown', function(e){ if(e.key==='Escape'){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); menuBtn.focus(); } });

$('#a11yForm').addEventListener('submit', function(e){
  e.preventDefault();
  var email=$('#a11yEmail'), msg=$('#a11yMsg'), err=$('#a11yErr');
  if(!email.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())){ err.textContent='Please enter a valid email address so the Town can reply.'; email.focus(); return; }
  if(!msg.value.trim()){ err.textContent='Please describe the accessibility barrier.'; msg.focus(); return; }
  err.textContent=''; toast('Thank you. In the live site, your feedback would be sent to Town staff.'); e.target.reset();
});
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
