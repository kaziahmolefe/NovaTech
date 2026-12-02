/* Edutrack SIMS - shared logic for all pages (Days 6-8) */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOGIN='../Day%202/Day%202%20-%20Login.html',DASH='../Day%203/Day%203%20-%20Dashboard.html';
const RX={username:/^(?=.*\d)[A-Za-z0-9_]{4,20}$/,email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,phone:/^$|^\+?[0-9\s]{10,15}$/,
  password:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/};
const PW_RULE='Password must be 8+ characters with an uppercase letter, a lowercase letter, a number and a special character.';
const DAY=864e5,addDays=n=>new Date(Date.now()+n*DAY);
const ASSESSMENTS=[{id:'WEB512-F2',module:'Web Development (WEB512)',title:'Formative Assessment 2',in:5},
  {id:'PRG511-T1',module:'Programming (PRG511)',title:'Practical Test 1',in:9},
  {id:'DBA511-P1',module:'Databases (DBA511)',title:'Project Submission',in:14},
  {id:'NET511-E1',module:'Networking (NET511)',title:'Final Exam',in:21}].map(a=>({...a,due:addDays(a.in)}));
const RESOURCES=[['Student Handbook 2026','Guide','Rules, policies and academic calendar.'],
  ['HTML & CSS Study Notes','Notes','Revision notes for the web modules.'],['JavaScript Cheat Sheet','Notes','Core syntax and DOM reference.'],
  ['Assessment Submission Guide','Guide','How to prepare and submit assessments.'],['Referencing Guide (Harvard)','Guide','Citing sources correctly.'],
  ['CV & Interview Guide','Guide','Prepare for learnerships and internships.']];
const SUBJECTS=['Web Development','Programming','Databases','Networking','Mathematics','Accounting','Business Management','Communication'];
const LEVELS=['First year','Second year','Third year'],MODES=['In-person','Online','Either'],SLOTS=['Weekdays','Evenings','Weekends'];
const SEED=[
 {name:'Thando M.',type:'offer',subject:'Programming',level:'Second year',mode:'Online',slots:['Evenings','Weekends'],campus:'Johannesburg',note:'Python and JavaScript fundamentals.'},
 {name:'Aisha P.',type:'offer',subject:'Databases',level:'Third year',mode:'Either',slots:['Weekdays','Evenings'],campus:'Pretoria',note:'SQL queries and database design.'},
 {name:'Lebo K.',type:'offer',subject:'Web Development',level:'Second year',mode:'In-person',slots:['Weekdays'],campus:'Johannesburg',note:'HTML, CSS and responsive layouts.'},
 {name:'Sipho N.',type:'offer',subject:'Mathematics',level:'Third year',mode:'Online',slots:['Weekends'],campus:'Durban',note:'Calculus and statistics.'},
 {name:'Megan D.',type:'offer',subject:'Accounting',level:'Third year',mode:'Either',slots:['Evenings'],campus:'Cape Town',note:'Financial accounting basics.'},
 {name:'Karabo S.',type:'seek',subject:'Networking',level:'First year',mode:'Online',slots:['Evenings'],campus:'Pretoria',note:'Struggling with subnetting.'},
 {name:'Zanele B.',type:'seek',subject:'Programming',level:'First year',mode:'Either',slots:['Weekdays','Weekends'],campus:'Johannesburg',note:'Need help with loops and functions.'}];
const INSTITUTIONS=[
 {n:'University of the Witwatersrand',t:'University',p:'Gauteng',f:['Engineering','Health Sciences','Commerce','Law'],u:'https://www.wits.ac.za'},
 {n:'University of Cape Town',t:'University',p:'Western Cape',f:['Health Sciences','Commerce','Law','Science'],u:'https://www.uct.ac.za'},
 {n:'University of Johannesburg',t:'University',p:'Gauteng',f:['Engineering','Business','Humanities'],u:'https://www.uj.ac.za'},
 {n:'University of Pretoria',t:'University',p:'Gauteng',f:['Veterinary Science','Engineering','Law'],u:'https://www.up.ac.za'},
 {n:'Stellenbosch University',t:'University',p:'Western Cape',f:['AgriSciences','Engineering','Economic Sciences'],u:'https://www.sun.ac.za'},
 {n:'University of KwaZulu-Natal',t:'University',p:'KwaZulu-Natal',f:['Health Sciences','Agriculture','Law'],u:'https://www.ukzn.ac.za'},
 {n:'Tshwane University of Technology',t:'University of Technology',p:'Gauteng',f:['ICT','Engineering','Management Sciences'],u:'https://www.tut.ac.za'},
 {n:'Cape Peninsula University of Technology',t:'University of Technology',p:'Western Cape',f:['ICT','Engineering','Applied Sciences'],u:'https://www.cput.ac.za'},
 {n:'Durban University of Technology',t:'University of Technology',p:'KwaZulu-Natal',f:['Engineering','Business','Health Sciences'],u:'https://www.dut.ac.za'},
 {n:'University of South Africa (UNISA)',t:'Distance learning',p:'Nationwide',f:['Education','Law','Economic Sciences'],u:'https://www.unisa.ac.za'},
 {n:'TVET Colleges (Dept. of Higher Education)',t:'TVET college',p:'Nationwide',f:['Engineering studies','Business studies','Utility studies'],u:'https://www.dhet.gov.za'},
 {n:'NSFAS (funding information)',t:'Funding',p:'Nationwide',f:['Bursaries','Student loans'],u:'https://www.nsfas.org.za'}];
const OPPS=[
 {id:1,type:'Learnership',title:'IT Systems Support Learnership',field:'ICT',req:'Matric, Maths literacy or Maths',note:'Combines classroom training with workplace experience towards a recognised qualification.'},
 {id:2,type:'Learnership',title:'Business Administration Learnership',field:'Business',req:'Matric',note:'Learn office administration and customer service on the job.'},
 {id:3,type:'Internship',title:'Junior Web Developer Internship',field:'ICT',req:'Diploma or degree in progress',note:'Build real websites alongside a development team.'},
 {id:4,type:'Internship',title:'Marketing & Social Media Intern',field:'Marketing',req:'Diploma or degree in progress',note:'Content creation, campaigns and analytics.'},
 {id:5,type:'Graduate programme',title:'Graduate Software Engineer Programme',field:'ICT',req:'Completed degree or diploma',note:'12 to 24 month structured rotation with mentoring.'},
 {id:6,type:'Graduate programme',title:'Graduate Trainee: Finance',field:'Finance',req:'Completed B.Com or similar',note:'Rotations across accounting, audit and reporting.'}];
const COUNSELLORS=[{n:'Ms Naledi Khumalo',s:'Learnerships & Graduate Programmes'},{n:'Mr Pieter Jacobs',s:'University & College Applications'},{n:'Dr Amina Patel',s:'Internships, Work Placements & CV Support'},{n: 'Dr Palesa Molefe', s: 'Mental Health Checks & Academic Support'}];
const TOPICS=['Learnerships','Internships','Graduate programmes','University / college applications','CV & interview preparation', 'Work Placement Assistance', 'Mental Health Check-In', 'Academic Support'];

function msg(el,text,ok){el.textContent=text;el.className='msg '+(ok?'ok':'err')}
async function hash(t){
  if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  return btoa(t);
}
async function currentUser(){const s=await DB.get('meta','session');return s?DB.get('users',s.username):null}
function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const fmtSize=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.ceil(b/1024)+' KB';
const fmtDate=d=>new Date(d).toLocaleDateString('en-ZA',{day:'numeric',month:'short',year:'numeric'});
const opts=(arr,ph)=>(ph?`<option value="">${ph}</option>`:'')+arr.map(x=>`<option>${esc(x)}</option>`).join('');
const slotsChecked=()=>$$('input[name=slot]:checked').map(c=>c.value);

/* Smart tutor matching: subject must match and roles must be opposite (offer vs seek); then score */
function score(a,b){
  if(a.subject!==b.subject||a.type===b.type)return 0;
  let s=50;
  if(a.level===b.level)s+=20;
  if(a.mode===b.mode||a.mode==='Either'||b.mode==='Either')s+=15;
  if(a.slots.some(x=>b.slots.includes(x)))s+=15;
  return s;
}
const tCard=(t,s,reqd)=>`<div class="person"><div class="avatar sm">${esc(t.name[0])}</div><div class="grow"><strong>${esc(t.name)}</strong> <span class="badge">${t.type==='offer'?'Tutor':'Needs a tutor'}</span><br><small class="muted">${esc(t.subject)} · ${esc(t.level)} · ${esc(t.mode)} · ${esc(t.slots.join(', '))}${t.campus?' · '+esc(t.campus):''}</small>${t.note?`<br><small>${esc(t.note)}</small>`:''}</div>${s?`<span class="match">${s}% match</span>`:''}<button class="btn-sm" data-req="${t.id}" ${reqd?'disabled':''}>${reqd?'Requested':'Connect'}</button></div>`;

const pages={
  login(){
    $('#loginForm').addEventListener('submit',async e=>{
      e.preventDefault();
      const username=$('#username').value.trim().toLowerCase(),pw=$('#password').value;
      if(!username||!pw)return alert('Please enter both your username and password.');
      const u=await DB.get('users',username);
      if(!u||u.password!==await hash(pw))return alert('Login failed: incorrect username or password.');
      await DB.put('meta',{key:'session',username});location.href=DASH;
    });
  },
  register(){
    $('#campus').innerHTML=opts(['Johannesburg','Pretoria','Cape Town','Durban'],'Select campus');
    $('#regForm').addEventListener('submit',async e=>{
      e.preventDefault();
      const v=id=>$('#'+id).value.trim(),out=$('#out');
      if(['firstName','lastName','studentNo','username','email','campus','course'].some(id=>!v(id))||!$('#password').value)return msg(out,'All fields are required. Nothing may be left blank.',false);
      if(!/^\p{L}+$/u.test(v('firstName')))return msg(out,'First name must contain letters only.',false);
      if(!/^\p{L}+$/u.test(v('lastName')))return msg(out,'Last name must contain letters only.',false);
      if(!/^\d{1,7}$/.test(v('studentNo')))return msg(out,'Student number must contain digits only and be no more than 7 digits.',false);
      if(!RX.username.test(v('username')))return msg(out,'Username must be 4-20 characters, use only letters, numbers or underscores, and include at least one number.',false);
      if(!RX.email.test(v('email')))return msg(out,'Please enter a valid email address.',false);
      if(!RX.password.test($('#password').value))return msg(out,PW_RULE,false);
      if($('#password').value!==$('#confirm').value)return msg(out,'Passwords do not match.',false);
      const username=v('username').toLowerCase();
      if(await DB.get('users',username))return msg(out,'That username is already taken.',false);
      await DB.put('users',{username,password:await hash($('#password').value),firstName:v('firstName'),lastName:v('lastName'),studentNo:v('studentNo'),email:v('email'),campus:v('campus'),course:v('course'),phone:'',address:'',registered:new Date().toISOString()});
      msg(out,'Registration successful! Redirecting to login...',true);setTimeout(()=>location.href=LOGIN,1200);
    });
  },
  async dashboard(u){
    $('#wName').textContent=u.firstName;
    $('#stRes').textContent=RESOURCES.length;$('#stAss').textContent=ASSESSMENTS.length;
    const subs=(await DB.all('uploads')).filter(f=>f.owner===u.username);
    $('#stSub').textContent=subs.length;
    $('#stReq').textContent=(await DB.all('requests')).filter(r=>r.from===u.username).length;
    $('#assessList').innerHTML=ASSESSMENTS.map((a,i)=>{
      const done=subs.some(s=>s.assessmentId===a.id),m=a.due.toLocaleString('en-ZA',{month:'short'}).toUpperCase().replace('.','');
      return `<article class="assessment"><div class="date-tile"><span>${m}</span><strong>${a.due.getDate()}</strong></div><div><h3>${a.title}</h3><p>${a.module}</p><span class="assessment-tag ${i%2?'lavender-tag':''}">${done?'SUBMITTED':'UPCOMING'}</span></div></article>`;
    }).join('');
  },
  resources(){
    $('#res').innerHTML=RESOURCES.map((r,i)=>`<div class="content-card"><span class="badge">${r[1]}</span><h3>${r[0]}</h3><p class="muted">${r[2]}</p><button class="button" data-i="${i}">Download</button></div>`).join('');
    $('#res').addEventListener('click',e=>{const r=RESOURCES[e.target.dataset.i];if(r)saveBlob(new Blob([r[0]+'\n\n[Placeholder content] '+r[2]],{type:'text/plain'}),r[0].replace(/\W+/g,'_')+'.txt')});
  },
  uploads(u){
    $('#assessment').innerHTML='<option value="">Select assessment</option>'+ASSESSMENTS.map(a=>`<option value="${a.id}">${a.title} - ${a.module} (due ${fmtDate(a.due)})</option>`).join('');
    async function draw(){
      const subs=(await DB.all('uploads')).filter(f=>f.owner===u.username);
      $('#list').innerHTML=subs.length?subs.map(f=>`<div class="row"><span>${esc(f.name)}<br><small class="muted">${esc(f.assessmentTitle)}</small></span><button class="btn-sm danger" data-id="${f.id}">Delete</button></div>`).join(''):'<p class="muted">No submissions yet.</p>';
    }
    $('#upForm').addEventListener('submit',e=>{
      e.preventDefault();
      const f=$('#file').files[0],a=ASSESSMENTS.find(x=>x.id===$('#assessment').value);
      if(!a)return msg($('#out'),'Please select an assessment.',false);
      if(!f)return msg($('#out'),'Please choose a file to upload.',false);
      if(f.size>5242880)return msg($('#out'),'File is too large (max 5 MB).',false);
      if(!$('#declare').checked)return msg($('#out'),'Please accept the academic integrity declaration.',false);
      const bar=$('.bar'),fill=$('.bar div');bar.style.display='block';fill.style.width='0';let p=0;msg($('#out'),'Uploading...',true);
      const t=setInterval(async()=>{ /* placeholder upload: simulated progress, then stored in IndexedDB */
        p+=20;fill.style.width=p+'%';
        if(p>=100){clearInterval(t);
          await DB.put('uploads',{owner:u.username,name:f.name,type:f.type,size:f.size,assessmentId:a.id,assessmentTitle:a.title+' ('+a.module+')',date:new Date().toISOString(),blob:f});
          msg($('#out'),'Upload complete: '+f.name,true);e.target.reset();bar.style.display='none';draw();}
      },250);
    });
    $('#list').addEventListener('click',async e=>{if(e.target.dataset.id){await DB.del('uploads',+e.target.dataset.id);draw()}});
    draw();
  },
  async downloads(u){
    const subs=(await DB.all('uploads')).filter(f=>f.owner===u.username);
    $('#mine').innerHTML=subs.length?subs.map(f=>`<div class="row"><span><strong>${esc(f.name)}</strong><br><small class="muted">${esc(f.assessmentTitle)} | ${fmtSize(f.size)} | ${fmtDate(f.date)}</small></span><span><button class="btn-sm" data-view="${f.id}">View</button> <button class="btn-sm" data-id="${f.id}">Download</button></span></div>`).join(''):'<p class="muted">You have not uploaded any assessments yet.</p>';
    $('#mine').addEventListener('click',async e=>{
      const d=e.target.dataset;
      if(d.id){const f=await DB.get('uploads',+d.id);saveBlob(f.blob,f.name)}
      if(d.view){const f=await DB.get('uploads',+d.view);window.open(URL.createObjectURL(f.blob),'_blank')}
    });
    $('#sample').addEventListener('click',()=>saveBlob(new Blob(['Placeholder assessment for '+u.firstName+' '+u.lastName+'\nStudent No: '+u.studentNo],{type:'text/plain'}),'Sample_Assessment.txt'));
  },
  async tutors(u){
    if(!(await DB.get('meta','seeded'))){for(const s of SEED)await DB.put('tutors',{...s,owner:'seed'});await DB.put('meta',{key:'seeded',v:1})}
    $('#subject').innerHTML=opts(SUBJECTS,'Select subject');$('#level').innerHTML=opts(LEVELS);$('#mode').innerHTML=opts(MODES);
    $('#fSubject').innerHTML=opts(SUBJECTS,'All subjects');
    async function draw(){
      const all=await DB.all('tutors'),mine=all.filter(t=>t.owner===u.username),others=all.filter(t=>t.owner!==u.username);
      const reqs=(await DB.all('requests')).filter(r=>r.from===u.username),isReq=t=>reqs.some(r=>r.toId===t.id);
      $('#matches').innerHTML=mine.length?mine.map(m=>{
        const ms=others.map(t=>({t,s:score(m,t)})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,3);
        return `<div class="content-card"><div class="row"><div><strong>${m.type==='offer'?'You offer to tutor':'You need a tutor for'}: ${esc(m.subject)}</strong><br><small class="muted">${esc(m.level)} · ${esc(m.mode)} · ${esc(m.slots.join(', '))}</small></div><button class="btn-sm danger" data-del="${m.id}">Remove</button></div>`+(ms.length?ms.map(x=>tCard(x.t,x.s,isReq(x.t))).join(''):'<p class="muted">No matches yet. Check back as more students join.</p>')+'</div>';
      }).join(''):'<p class="muted">Post a listing above to see your smart matches.</p>';
      const fs=$('#fSubject').value,ft=$('#fType').value,list=others.filter(t=>(!fs||t.subject===fs)&&(!ft||t.type===ft));
      $('#browse').innerHTML=list.length?list.map(t=>tCard(t,0,isReq(t))).join(''):'<p class="muted">No listings found.</p>';
      $('#reqs').innerHTML=reqs.length?reqs.map(r=>`<div class="row"><span><strong>${esc(r.toName)}</strong> · ${esc(r.subject)}<br><small class="muted">Sent ${fmtDate(r.date)}</small></span><span class="badge">${r.status}</span></div>`).join(''):'<p class="muted">No connection requests yet.</p>';
    }
    $('#tForm').addEventListener('submit',async e=>{
      e.preventDefault();
      if(!$('#subject').value)return msg($('#out'),'Please select a subject.',false);
      if(!slotsChecked().length)return msg($('#out'),'Choose at least one availability slot.',false);
      await DB.put('tutors',{owner:u.username,name:u.firstName+' '+u.lastName[0]+'.',type:$('#ttype').value,subject:$('#subject').value,level:$('#level').value,mode:$('#mode').value,slots:slotsChecked(),campus:u.campus,note:$('#note').value.trim()});
      msg($('#out'),'Listing posted. Your best matches are shown below.',true);e.target.reset();draw();
    });
    ['#fSubject','#fType'].forEach(s=>$(s).addEventListener('change',draw));
    document.addEventListener('click',async e=>{
      const r=e.target.closest('[data-req]'),d=e.target.closest('[data-del]');
      if(r){const t=await DB.get('tutors',+r.dataset.req);await DB.put('requests',{from:u.username,toId:t.id,toName:t.name,subject:t.subject,date:new Date().toISOString(),status:'Pending'});draw()}
      if(d){await DB.del('tutors',+d.dataset.del);draw()}
    });
    draw();
  },
  career(u){
    $$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('active',x===b));$$('.panel').forEach(p=>p.hidden=p.id!=='tab-'+b.dataset.tab)});
    $('#it').innerHTML=opts([...new Set(INSTITUTIONS.map(i=>i.t))],'All types');
    function inst(){
      const q=$('#iq').value.toLowerCase(),t=$('#it').value;
      $('#instList').innerHTML=INSTITUTIONS.filter(i=>(!t||i.t===t)&&(!q||(i.n+i.p+i.f.join()).toLowerCase().includes(q))).map(i=>`<div class="content-card"><span class="badge">${i.t}</span><h3>${i.n}</h3><p class="muted">${i.p} · ${i.f.join(', ')}</p><a class="button" href="${i.u}" target="_blank" rel="noopener">Visit website →</a></div>`).join('')||'<p class="muted">No institutions match your search.</p>';
    }
    async function opps(){
      const saved=(await DB.all('saved')).filter(s=>s.owner===u.username),t=$('#ot').value;
      $('#oppList').innerHTML=OPPS.filter(o=>!t||o.type===t).map(o=>`<div class="content-card"><span class="badge">${o.type}</span> <span class="badge">${o.field}</span><h3>${o.title}</h3><p class="muted">Requirements: ${o.req}</p><p>${o.note}</p><button class="btn-sm" data-save="${o.id}">${saved.some(s=>s.oppId===o.id)?'Saved ✓':'Save'}</button></div>`).join('');
    }
    async function bookings(){
      const b=(await DB.all('bookings')).filter(x=>x.owner===u.username);
      $('#bookings').innerHTML=b.length?b.map(x=>`<div class="row"><span><strong>${esc(x.counsellor)}</strong> · ${esc(x.topic)}<br><small class="muted">${fmtDate(x.when)} · ${esc(x.mode)}</small></span><span class="badge">Requested</span></div>`).join(''):'<p class="muted">No sessions booked yet.</p>';
    }
    $('#iq').addEventListener('input',inst);$('#it').addEventListener('change',inst);$('#ot').addEventListener('change',opps);
    $('#oppList').addEventListener('click',async e=>{
      const id=+e.target.dataset.save;if(!id)return;
      const s=(await DB.all('saved')).find(x=>x.owner===u.username&&x.oppId===id);
      s?await DB.del('saved',s.id):await DB.put('saved',{owner:u.username,oppId:id});opps();
    });
    $('#counsellor').innerHTML='<option value="">Select counsellor</option>'+COUNSELLORS.map(c=>`<option value="${c.n}">${c.n} - ${c.s}</option>`).join('');
    $('#topic').innerHTML=opts(TOPICS,'Select topic');$('#cmode').innerHTML=opts(['In-person','Online','Phone']);
    $('#when').min=addDays(1).toISOString().slice(0,10);
    $('#bForm').addEventListener('submit',async e=>{
      e.preventDefault();
      if(!$('#counsellor').value||!$('#topic').value||!$('#when').value)return msg($('#out'),'Please choose a counsellor, topic and date.',false);
      await DB.put('bookings',{owner:u.username,counsellor:$('#counsellor').value,topic:$('#topic').value,when:$('#when').value,mode:$('#cmode').value,note:$('#bnote').value.trim()});
      msg($('#out'),'Session requested (demo). A counsellor will confirm by email.',true);e.target.reset();bookings();
    });
    inst();opps();bookings();
  },
  personal(u){
    $('#campus').innerHTML=opts(['Johannesburg','Pretoria','Cape Town','Durban'],'Select campus');
    ['username','firstName','lastName','studentNo','email','campus','course','phone','address'].forEach(k=>$('#'+k).value=u[k]||'');
    $('#pForm').addEventListener('submit',async e=>{
      e.preventDefault();const out=$('#out');
      if(!$('#firstName').value.trim()||!$('#lastName').value.trim()||!$('#course').value.trim())return msg(out,'Name and course cannot be blank.',false);
      if(!RX.email.test($('#email').value.trim()))return msg(out,'Please enter a valid email address.',false);
      if(!RX.phone.test($('#phone').value.trim()))return msg(out,'Enter a valid phone number (10-15 digits).',false);
      ['firstName','lastName','email','course','phone','address'].forEach(k=>u[k]=$('#'+k).value.trim());u.campus=$('#campus').value;
      await DB.put('users',u);msg(out,'Your details were saved.',true);
    });
    $('#pwForm').addEventListener('submit',async e=>{
      e.preventDefault();const out=$('#pwOut'),cur=$('#current').value,n=$('#newPw').value;
      if(!cur||!n)return msg(out,'Please fill in all password fields.',false);
      if(u.password!==await hash(cur))return msg(out,'Current password is incorrect.',false);
      if(!RX.password.test(n))return msg(out,PW_RULE,false);
      if(n!==$('#confirmPw').value)return msg(out,'New passwords do not match.',false);
      u.password=await hash(n);await DB.put('users',u);msg(out,'Password updated.',true);e.target.reset();
    });
  },
  contact(u){
    $('#name').value=u.firstName+' '+u.lastName;$('#email').value=u.email;
    $('#cForm').addEventListener('submit',async e=>{
      e.preventDefault();const s=$('#subject').value.trim(),t=$('#text').value.trim();
      if(!s||!t)return msg($('#out'),'Please enter a subject and message.',false);
      await DB.put('messages',{from:u.username,email:u.email,subject:s,text:t,date:new Date().toISOString()});
      msg($('#out'),'Message sent (demo). We will reply within 2 working days.',true);$('#subject').value='';$('#text').value='';
    });
  }
};

function setupUI(){
  const btn=$('#themeBtn'),root=document.documentElement;
  const paint=()=>{if(btn)btn.textContent=root.dataset.theme==='dark'?'☀':'☾'};paint();
  if(btn)btn.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('edu-theme',root.dataset.theme)}catch(e){}paint()});
  document.querySelectorAll('.password-toggle').forEach(toggle=>{
    toggle.addEventListener('click',()=>{
      const input=document.getElementById(toggle.getAttribute('aria-controls'));
      const showing=input.type==='password';
      input.type=showing?'text':'password';
      toggle.setAttribute('aria-pressed',String(showing));
      toggle.setAttribute('aria-label',showing?'Hide password':'Show password');
    });
  });
  const sb=$('#sidebar'),sc=$('#scrim'),tog=o=>{sb.classList.toggle('open',o);sc.classList.toggle('show',o)};
  if($('#menuBtn')){$('#menuBtn').addEventListener('click',()=>tog(true));sc.addEventListener('click',()=>tog(false))}
  if($('#currentDate'))$('#currentDate').textContent=new Date().toLocaleDateString('en-ZA',{weekday:'long',day:'numeric',month:'long'});
}
document.addEventListener('DOMContentLoaded',async()=>{
  setupUI();
  const p=document.body.dataset.page,open=['login','register','sitemap','wireframe'].includes(p),user=await currentUser();
  if(!open&&!user){location.href=LOGIN;return}
  if(p==='login'&&user){location.href=DASH;return}
  if(user&&$('#pName')){$('#pName').textContent=user.firstName+' '+user.lastName;$('#pAvatar').textContent=user.firstName[0].toUpperCase()}
  if($('#logout'))$('#logout').addEventListener('click',async e=>{e.preventDefault();await DB.del('meta','session');location.href=LOGIN});
  if(pages[p])pages[p](user);
});
