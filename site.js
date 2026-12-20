/* Copyright (c) 2026 Gaurishankar Vhadle. All rights reserved. */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const paths={
 arrow:'M3 12h17m-7-7 7 7-7 7',up:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',back:'M21 12H4l7-7m-7 7 7 7',right:'m9 5 7 7-7 7',more:'m6 9 6 6 6-6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14m0-14L5 19',menu:'M2 7h20M2 17h20',
 search:'M19 10.6A8.3 8.3 0 1 1 2.4 10.6a8.3 8.3 0 0 1 16.6 0ZM17 17l5 5',play:'M7 4.5 19 12 7 19.5Z',pause:'M8 5h2v14H8zM15 5h2v14h-2z',
 Earth:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2c6.5 5 6.5 15 0 20-6.5-5-6.5-15 0-20ZM4 6q8 4 16 0M4 18q8-4 16 0',
 Water:'M1 8q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 13q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 18q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0',
 Air:'M2 9h8a3.5 3.5 0 1 0-3.5-3.5M1 12h17.7a3.4 3.4 0 1 0-3.4-3.4M4 15h9a3.2 3.2 0 1 1-3.2 3.2',
 Space:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM4 12C-7 23 13 14 20 9q5-5-2-3M3 18q4 3 16-3',
 Life:'M4 18C1 5 15 7 21 2c0 9-1 21-15 18M2 22 16 10m-6 5v-4m-1 5 5 .25',
 Intelligence:'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
 atom:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM22 12a10 4.2 0 1 1-20 0 10 4.2 0 0 1 20 0ZM17 3.34a10 4.2-60 1 1-10 17.32A10 4.2-60 1 1 17 3.34ZM17 20.66a10 4.2 60 1 1-10-17.32 10 4.2 60 1 1 10 17.32Z',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',linkedin:'M5 9v10M5 5h.01M10 19V9m0 5c0-6 9-7 9 0v5'
};
const icon=k=>`<svg class="ic ${k}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const esc=x=>String(x??'').replace(/[&<>'"]/g,z=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[z]));
const pad=n=>String(n).padStart(2,'0'), pic=(im,alt='',eager=false)=>`<img loading="${eager?'eager':'lazy'}" src="media/${im}.webp" alt="${esc(alt)}">`;
const route=(...p)=>'#/'+p.map(v=>encodeURIComponent(v)).join('/');
const link=(href,title,cls='cta',i='arrow')=>`<a class="${cls}" href="${href}">${title}${i?icon(i):''}</a>`;
const btn=(action,i,lab,cls='round')=>`<button type="button" class="${cls}" data-do="${action}" aria-label="${lab}" title="${lab}">${icon(i)}</button>`;
const eyebrow=t=>`<div class="eyebrow">${t}</div>`;
const brand=`<a class="brand" aria-label="Rv5 UKSAG home" href="#/">${pic('rv5','',true)}<span>Rv5 <b>UKSAG</b></span></a>`;
const all=Object.values(fields),topics=[], groups=['Earth','Water','Air','Space','Life','Intelligence'],main=$('main'),panel=$('#panel'),shade=$('#shade'),find=$('#search');
for (const f of all)for(const [a,sp] of Object.entries(f.groups))for(const [b,ts] of Object.entries(sp))for(const t of ts)topics.push([f.id,a,b,t]);
const firm='https://www.linkedin.com/company/rv5-uksag/', founderLink='https://www.linkedin.com/in/gaurishankar-vhadle-1540732ab/',mail='contact.rv5hq@gmail.com';
const tech=['robotics','ai','cloud','silicon','space','industry'];
const about=[['Headquarters','campus'],['Vedic Eternal','library'],['Heritage projects','heritage'],['Visual collection','gallery'],['Our company','about'],['Founder & CEO','founder'],['Our vision','vision'],['Culture & heritage','industries/heritage'],['Control Center','contact']];
const pages=[['Industries','industries'],['Technology','technology'],['Education','learn'],['Services','services'],['Innovation','innovation'],['Careers','careers'],['About','about']];
const services=[
 ['design','UI/UX design','Websites, mobile products and enterprise dashboards shaped around real tasks.','User flows · Wireframes · UI system · Developer handoff','Which product or screens should we design, and who will use them?','design'],
 ['research','User research','Find out what people need before deciding what to build.','Research plan · Interviews · Findings · Recommendations','What decision will the research inform? Who could take part?','3'],
 ['review','Design review','Review a digital journey from the first screen to the final confirmation.','Annotated screens · Usability findings · Accessibility observations','Which journey should we review? Include a public URL if helpful.','laptop'],
 ['testing','Prototype testing','Observe how people use a working prototype and identify the points where they hesitate.','Task script · Observations · Prioritised improvements','What task should participants be able to complete?','phone']
];
const products=[
 ['phone','Rv5 Phone','A camera and field notebook in one. Keep an inscription, a translation and a spoken memory together.','Capture','People could attach a recording to the original image and choose who can read the transcript.'],
 ['laptop','Rv5 Laptop','A portable desk for field research. Compare recordings, drawings and source notes side by side.','Study','A local project folder would preserve each version until the next opportunity to connect.'],
 ['watch','Rv5 Watch','A quiet companion for reading, fieldwork and travel, with a physical crown for setting a focus interval.','Focus','A subtle vibration would mark the end of a session without disturbing the room.'],
 ['mobility','Vyom GT','A grand touring concept for the road between the city and the coast.','Travel','See how road, ferry and rail connections fit together in the Rv5 Travel study.']
];
const projects=[
 ['skill','Skill Trust Graph','laptop','Follow a skill back to a project, its evidence and a mentor’s feedback.'],
 ['travel','Rv5 Travel','mobility','Compare travel times for a route that crosses land and water.'],
 ['nexus','Nexus ERP','7','Issue supplies from a campus workshop and follow the stock movement.'],
 ['martanda','Martanda Bhairava','6','See how permission shapes a community archive.'],
 ['learning','Learning path','gurukul','Choose a course and explore your next activity.'],
 ['history','India through time','park','Look at history through architecture, scripts and public journeys.'],
 ['material','Materials catalogue','ore','Compare sample prices for different quantities of raw materials.']
];
const photo=(f,a='',b='',t='')=>{
 const path=[f.id,a,b,t].filter(Boolean);
 if(a){const im=below(path).map(lookup).find(r=>r[2]);if(im)return im[2]}

 const p=[a,b,t].join(' ');
 if(/Skin|dermatology/i.test(p))return 'skin';
 if(/brain|neurology|neurosurgery/i.test(p))return 'brain';
 if(/zippers/i.test(p))return 'zipper';
 if(/manipulation|dexterous|finger joints/i.test(p))return 'dexterity';
 if(/polar|antarct|arctic/i.test(p))return 'polar';
 if(/(?:aviation|airport|aircraft|air )/i.test(p))return 'flight';
 if(/petroleum|natural gas/.test(p.toLowerCase()))return 'oil';
 if(/ornaments|jewellery/i.test(p))return 'luxury';
 if(/temples|martanda|monuments/i.test(p))return '6';
 if(/subsea|submers|ferrie|marine transit/i.test(p))return 'ocean';
 if(/orbital transport/i.test(p))return 'space';
 if(/tunnel transport|rail & road/i.test(p))return 'city';
 if(/watches/i.test(p))return 'watch';
 if(/universities|research labs/i.test(p))return 'campus';
 if(/everyday objects/i.test(p)&&!t)return 'zipper';
 if(/laptop/i.test(p))return 'laptop';
 if(/phone/i.test(p))return 'phone';
 if(/science parks/i.test(p))return 'park';
 if(f.id==='health'&&a&&!/heart|cardio/i.test(p))return /clinical/i.test(p)?'8':'3';
 return f.img;
};
const dropdown=['industries','technology','about'];
const titleLink=(name,key)=>`<a href="#/${key}">${name}${icon('up')}</a>`;
$('header').innerHTML=brand+`<nav aria-label="Main">${pages.map(([label,key])=>dropdown.includes(key)?`<button data-toggle="${key}" aria-expanded="false">${label}${icon('more')}</button>`:`<a href="#/${key}">${label}</a>`).join('')}</nav><div class="tools">${btn('search','search','Search Rv5','bare')}<i></i>${link('#/contact','Contact','cta contact','up')}<button class="bare mobile" data-toggle="mobile" aria-label="Menu" aria-expanded="false">${icon('menu')}</button></div>`;
$('footer').innerHTML=`<div class="footerlinks"><div>${brand}<p>Anantam Atikramya<br>Beyond Every Horizon</p><button class="replay" data-do="intro">${icon('play')} Replay intro</button></div><div><b>Explore</b>${pages.slice(0,5).map(([n,k])=>link('#/'+k,n,'','')).join('')}</div><div><b>Company</b>${[...about,pages[5],['Time machine','time']].map(([n,k])=>link('#/'+k,n,'','')).join('')}</div><div><b>Connect</b>${link('#/contact','Control Center','','')+link('mailto:'+mail,mail,'','')+link(firm,'LinkedIn','','up')}</div></div><div class="legal"><span>© 2026 Rv5 UKSAG</span><a href="#/privacy">Privacy & credits</a><button data-do="top">Back to top ↑</button></div>`;
let openNav='',navTrigger,selection=[],current=[],cleanup=[],slidesIndex=0;
function closeNav(focus=false){
 panel.hidden=shade.hidden=true;document.body.classList.remove('openNav');
 $$('[data-toggle]').forEach(e=>e.setAttribute('aria-expanded','false'));
 if(focus)navTrigger?.focus(); openNav='';
}
function showPanel(key,trigger){
 if(key===openNav){closeNav(true);return}
 closeNav();openNav=key;navTrigger=trigger;trigger.setAttribute('aria-expanded','true');
 panel.hidden=shade.hidden=false;document.body.classList.add('openNav');panel.className=key;
 const heading=key==='mobile'?'Menu':key==='about'?'About Rv5':key==='technology'?'Technology':'Industries';
 panel.innerHTML=`<div class="panelhead">${key==='mobile'?'<strong>Menu</strong>':link('#/'+key,'Explore '+heading,'inline')}${btn('close','close','Close menu','bare')}</div><div class="menuBody"></div>`;
 if(key==='industries'){
  const x=Object.hasOwn(fields,current[1])?fields[current[1]]:fields.robotics;selection=validPath(current.slice(1))?current.slice(1,4):[x.id];
  $('.menuBody',panel).innerHTML=`<div class="tree">${['Industry','Discipline','Specialty','Subject'].map((e,i)=>`<div><small>${e}</small><div id="col${i}" class="column"></div></div>`).join('')}</div><div class="navPreview"></div>`;
  tree(0);
  for (const b of $$('[data-level][aria-pressed=true]',panel))b.parentNode.scrollTop=Math.max(0,b.offsetTop-b.parentNode.offsetTop-50);
 }else if(key==='technology')$('.menuBody',panel).innerHTML=tech.map(k=>`<a class="techline" href="#/industries/${k}">${pic(fields[k].img)}${fields[k].short}${icon('up')}</a>`).join('');
 else $('.menuBody',panel).innerHTML=(key==='mobile'?[...pages,...morePages.slice(1),['Our vision','vision'],['Founder & CEO','founder'],['Control Center','contact']]:about).map(([n,k])=>titleLink(n,k)).join('');
}
function tree(from){
 const f=fields[selection[0]];
 const a=f.groups,b=a[selection[1]]||Object.values(a)[0];
 if(!a[selection[1]])selection[1]=Object.keys(a)[0];
 if(!b[selection[2]])selection[2]=Object.keys(b)[0];
 const vals=[Object.keys(fields),Object.keys(a),Object.keys(b),b[selection[2]]];
 for(let i=from;i<4;i++){
  const col=$('#col'+i);col.innerHTML=vals[i].map(v=>i===3?link(route('industries',...selection.slice(0,3),v),v,'branch','up'):`<button class="branch" data-level="${i}" data-value="${esc(v)}" aria-pressed="${v===selection[i]}">${i?v:fields[v].short}${icon('right')}</button>`).join('');
  if(i>0)col.insertAdjacentHTML('beforeend',link(route('industries',...selection.slice(0,i)),'Overview','see'));
 }
 $('.navPreview').innerHTML=`${pic(photo(f,...selection.slice(1)))}<h3>${f.short}</h3>${link(route('industries',f.id),'Open industry','inline')}`;
}
function setTree(b){
 const i=+b.dataset.level;
 selection=selection.slice(0,i).concat(b.dataset.value);
 $$('.branch',b.parentElement).forEach(z=>z.setAttribute('aria-pressed',String(z===b)));tree(i+1)
}
function invitation(text='Have a question for Rv5?',url='#/contact',label='Get in touch'){
 return `<section class="invitation row"><h2>${text}</h2>${link(url,label,'cta','up')}</section>`
}
function cover(tag,h,p,img,action='',pos=''){
 return `<section class="cover ${pos}"><div>${eyebrow(tag)}<h1>${h}</h1><p>${p}</p>${action}</div>${img?pic(img,'',true):''}</section>`;
}
function blockTitle(tag,h,extra=''){return `<div class="row sectitle"><div>${eyebrow(tag)}<h2>${h}</h2></div>${extra}</div>`}
function card(f){
 return `<a href="#/industries/${f.id}" class="card ${f.id}"><div class="photo">${pic(f.img)}</div><span>${f.short}${icon('up')}</span></a>`
}
function grid(ids){return `<div class="cards">${ids.map(k=>card(fields[k])).join('')}</div>`}
const slides=[
 ['cosmic','From atoms<br>to the <em>cosmos.</em>','Inspired by the rhythm of creation, Rv5 connects education, science and technology across disciplines.','Explore industries','industries','Shiva · Nataraja','industries/heritage/Living%20traditions/Sacred%20art/Nataraja'],
 ['horizon','From atoms<br>to the <em>cosmos.</em>','Rv5 brings education, design and research together to explore how people learn, build and live.','Explore industries','industries','Humanoid robotics','industries/robotics'],
 ['space','A classroom<br>in <em>orbit.</em>','Follow an Earth observation from a satellite in space to a student’s desk in India.','Explore space','industries/space','Space & astronomy','industries/space'],
 ['ocean','Below the<br><em>surface.</em>','Explore the sea through research submersibles, the ecosystems they encounter and a virtual dive.','Explore oceans','industries/water','Ocean exploration','industries/water'],
 ['silicon','The world<br>in a <em>chip.</em>','Trace the connections between semiconductor design, robotics and the devices we carry.','Explore silicon','industries/silicon','Rv5 Silicon','industries/silicon'],
 ['gurukul','Learning<br>for <em>life.</em>','From a teacher’s voice in the Gurukul to independent research in a lab, discover our vision for education.','Explore education','industries/education','Education vision','industries/education']
];
function home(){
 return `<section class="hero" aria-label="Featured stories"><div id="frames"></div><div class="herofoot"><div class="slidebuttons">${btn('previous','back','Previous slide')}${btn('next','arrow','Next slide')}<div class="indicators">${slides.map((s,i)=>`<button data-slide="${i}" aria-label="Show ${s[5]}"></button>`).join('')}</div></div><div id="feature"></div></div></section>
 <nav class="ribbon" aria-label="Explore by theme">${groups.map(g=>`<a href="${route('industries','theme',g)}">${icon(g)}<span>${g}</span></a>`).join('')}</nav>
 <section class="section highlights">${blockTitle('Our universe','Explore industries',link('#/industries','All 22 industries','inline'))}<div class="tabs" id="spot">${['Featured','Technology','Planet','People'].map((t,i)=>`<button data-spot="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div id="featured">${grid(spotlights[0])}</div></section>
 <section class="world split"><div>${eyebrow('Our vision')}<h2>From India<br>to the universe.</h2><p>Rv5 began with a question about education. How could a lesson connect the small things we make to the much larger world they belong to?</p>${link('#/vision','Discover our vision','cta white')}</div><div class="globe"><canvas id="planet" tabindex="0" aria-label="Globe. Drag or use the arrow keys to rotate."></canvas><button id="spin">Pause rotation</button></div></section>
 ${campus()}
 <section class="section split booksBanner">${pic('vidya0','A manuscript in the Vedic library')}<div>${eyebrow('Rv5 Gnyana Vishwavidhyalaya')}<h2>Open a book.<br>Follow a question.</h2><p>Explore Vedic Eternal, the history of science and traveller accounts from across Asia.</p><div class="buttons">${link('#/library','Vedic Eternal')+link('#/learn','Learning stages','inline')}</div></div></section>
 ${designLab()}
 <section class="section aligned">${blockTitle('What we do today','Design & research',link('#/services','Explore services','inline'))}<div class="split statement">${pic('design','Reviewing a product interface')}<div><p>We help organisations understand their users and turn research into websites, apps and working prototypes.</p>${services.map(([k,n])=>link('#/services/'+k,n,'line','up')).join('')}</div></div></section>
 ${founder(false)}${invitation('Find your field at Rv5.','#/careers','Explore career paths')}`
}
const spotlights=[['health','ai','robotics','space','mobility','earth','cloud','water'],['silicon','cloud','ai','robotics','industry','media','finance','consumer'],['earth','water','air','space','energy','environment','food','architecture'],['education','health','heritage','society','consumer','travel','finance','media']];
function slide(i){
 slidesIndex=(i+slides.length)%slides.length;
 const [im,h,p,n,url,label,to]=slides[slidesIndex], target=$('#frames'),prev=$('.frame:not(.leaving)',target);
 if(prev){prev.classList.add('leaving');prev.setAttribute('inert','');setTimeout(()=>prev.remove(),580)}
 $('.hero').classList.toggle('night',!!slidesIndex);
 target.insertAdjacentHTML('beforeend',`<article class="frame ${slidesIndex?'deep':'dawn'}">${pic(im,'',true)}<div class="heroText">${eyebrow('One vision. Infinite possibilities.')}<h1>${h}</h1><p>${p}</p><div class="buttons">${link('#/'+url,n,'cta','arrow')}<button class="watch" data-do="story"><span>${icon('play')}</span>Our story</button></div></div></article>`);
 $('#feature').innerHTML=link('#/'+to,label,'pin','up');
 $$('[data-slide]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===slidesIndex)))
}
function designLab(){
 return `<section class="lab section">${blockTitle('Innovation lab','Designed by Rv5',link('#/innovation','Visit innovation','inline'))}<div class="product"><div class="productArt"></div><div><div class="tabs">${products.map(([k,n],i)=>`<button data-product="${i}">${n.replace('Rv5 ','')}</button>`).join('')}</div><div id="spec"></div></div></div></section>`
}
function model(i){
 const [im,n,d]=products[i];$('.productArt').innerHTML=pic(im,n,true);
 $('#spec').innerHTML=`<small>Product concept · 0${i+1}</small><h2>${n}</h2><p>${d}</p>${link(route('product',im),'Explore concept','inline')}`;
 $$('[data-product]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function founder(full=true){
 const h=full?'h1':'h2';
 return `<section class="founder"><div>${eyebrow('Founder & CEO')}<${h}>Gaurishankar<br><em>Vhadle</em></${h}><p>Gaurishankar named Rv5 in honour of Rajshri Vhadle and five sisters. His earliest projects explored how students learn and how technology can carry a story forward.</p>${full?link(founderLink,'Connect on LinkedIn','cta white','up'):link('#/founder','Meet our founder','cta white')}</div></section>`
}

const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\brobot legs?\b/g,'bipedal walking').replace(/\bore\b/g,'ore').replace(/\bgarments?\b/g,'clothing').replace(/\bshipping\b/g,'shipping').replace(/\bdoctor\b/g,'health').replace(/\btires?\b|\btyres\b/g,'tyre').replace(/\b(automotive|automobile|automobiles)\b/g,'cars').replace(/[^a-z0-9]+/g,' ').trim();
const match=(t,q)=>q.split(' ').every(v=>norm(t).includes(v));
const names=path=>[fields[path[0]].short,...path.slice(1)];
function results(term,out,category='',global=false){
 const q=norm(term),shown=[];
 if(global){
  for(const [n,k] of [...pages,...about,...morePages,['Gaurishankar Vhadle · Founder & CEO','founder'],...services.map(([k,n])=>[n,'services/'+k]),...products.map(([k,n])=>[n,'product/'+k]),...projects.map(([k,n])=>[n,'project/'+k])]){
   if((q?match(n,q):shown.length<7)&&!shown.some(s=>s[0]==='#/'+k))shown.push(['#/'+k,n])
  }
 }
 if(q){
  if(global)for(const {n,s,i,j} of allBooks)if(match(n,q))shown.push([route('library')+'?book='+i+'-'+j,'Reading room › '+n]);
  for(const f of all.filter(f=>!category||category===f.cat)){
   if(match(f.name+' '+f.short,q))shown.push([route('industries',f.id),f.name]);
   for(const [a,bs] of Object.entries(f.groups)){
    if(match(a,q))shown.push([route('industries',f.id,a),f.short+' › '+a]);
    for(const b of Object.keys(bs))if(match(b,q))shown.push([route('industries',f.id,a,b),f.short+' › '+a+' › '+b])
   }
  }
  for(const path of topics){
   const f=fields[path[0]],name=names(path).join(' › ');
   if((!category||category===f.cat)&&match(f.name+' '+name+({'Bipedal walking':' robot legs','Cargo ships':' shipping','Shoes':' sneakers','Dermis':' skincare','Stock':' stocks','Rocket research':' rockets','Trains':' trains railways','Temple sculpture':' temples','Clothing':' garments'}[path[3]]||''),q))shown.push([route('industries',...path),name])
  }
 }
 out.innerHTML=`<small>${!q?'Quick links':shown.length?shown.length+' result'+(shown.length===1?'':'s'):'No matches. Try a different subject or theme.'}</small>`;
 let n=0;
 function more(){
  out.insertAdjacentHTML('beforeend',shown.slice(n,n+18).map(([u,v])=>link(u,esc(v),'line','up')).join(''));n+=18;
  if(shown.length>n){const b=document.createElement('button');b.className='inline';b.textContent='Show more results';b.onclick=()=>{b.remove();more()};out.append(b)}
 } more();
}
function search(){
 closeNav();find.innerHTML=`<div class="row">${eyebrow('Search Rv5')+btn('closefind','close','Close search','bare')}</div><label class="finder">${icon('search')}<input autofocus type="search" placeholder="Search industries, projects and people" aria-label="Search the site"></label><div class="results"></div>`;
 const inp=$('input',find);inp.oninput=()=>results(inp.value,$('.results',find),'',true);inp.oninput();find.showModal();inp.focus()
}
function directory(cat=''){
 return `<section class="section directory"><div class="row titlebar"><div>${eyebrow('Our universe')}<h1>${cat||'All industries'}</h1></div><label class="finder">${icon('search')}<input id="query" type="search" aria-label="Find an industry or subject" placeholder="Search ${topics.length} subjects"></label></div>
 <div class="tabs categories">${['',...groups].map(g=>`<a href="${g?route('industries','theme',g):'#/industries'}" aria-current="${g===cat}">${g||'All industries'}</a>`).join('')}</div>
 <p class="smallcopy">Our long-term research and design interests. See <a href="#/services">Services</a> for work you can commission today.</p>
 <div class="results" hidden></div><div class="cards">${all.filter(f=>!cat||cat===f.cat).map(card).join('')}</div></section>${invitation('Explore careers by industry.','#/careers','Career explorer')}`
}
function breadcrumbs(path){
 return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/industries">Industries</a>${names(path).map((n,i)=>icon('right')+(i===path.length-1?`<span>${n}</span>`:link(route('industries',...path.slice(0,i+1)),n,'',''))).join('')}</nav>`
}
function validPath(p){
 const f=fields[p[0]];if(!Object.hasOwn(fields,p[0])||p.length>4)return false;
 const [id,a,b,t]=p;
 return (!a||Object.hasOwn(f.groups,a))&&(!b||Object.hasOwn(f.groups[a],b))&&(!t||f.groups[a]?.[b]?.includes(t))
}
function dive(path){
 const flecks=Array.from({length:55},(_,i)=>`<i style="left:${i*71%100}%;top:${i*i*61%130-15}%;--z:${0.3+(i%7)/6};--d:${i%4+1}px"></i>`).join('');
 return `<section class="section split fieldstudy abyss">
 <div class="studyart underwater">${pic('ocean','Rv5 submersible concept in a fictional underwater canyon')}<div class="depthveil"></div><div class="plankton" aria-hidden="true">${flecks}</div><div class="gauge" aria-hidden="true"></div><span id="metres">10 m</span></div>
 <div>${eyebrow('Virtual dive · Illustrated concept')}<h2>Into the blue</h2><p>Move the depth slider to explore a fictional underwater canyon as the light changes.</p>
 <label for="dive">Depth below the surface</label><input id="dive" type="range" min="10" step="10" max="1200" value="10" aria-valuetext="10 metres">
 <p id="logbook" aria-live="polite">Sunlit reef · Look for the orange coral on the right.</p>
 ${link(route('contact','partner',...path),'Discuss an ocean project','inline')}</div></section>`
}
function descend(e){
 const v=Number(e.target.value),a=$('.underwater');
 a.style.setProperty('--depth',String((v-10)/1190));$('#metres').textContent=v.toLocaleString('en-IN')+' m';e.target.setAttribute('aria-valuetext',v+' metres');
 const text=v<140?'Sunlit reef · Look for the orange coral on the right.':v<600?'The descent · The walls of the canyon disappear into shadow.':v<990?'Into the twilight · Follow the beams in front of the submersible.':'Night dive · Imagine recording the drifting specks lit by the lamps.';
 if($('#logbook').textContent!==text)$('#logbook').textContent=text
}
function fieldStudy(f,path){
 if(f.id==='water'&&path[1]!=='Freshwater')return dive(path);
 let mode=f.id;
 if(mode==='earth'&&path[1]==='Polar regions')mode='polar';
 const skin=path[2]==='Skin',head=mode==='health'&&photo(f,...path.slice(1))==='brain';
 const stories={
 space:['space','From orbit to India','A coastline from above','Follow a proposed lesson from a space mission to the geography classroom.'],
 silicon:['silicon','Rv5 Silicon','Inside a device','Trace a photograph from the camera to the screen of a phone.'],
 architecture:['campus','Architecture study','From drawing to campus','Move between a line study and the finished architectural concept.'],
 polar:['polar','Polar field notes',path[2]?path[2]+' in focus':'Life at the poles','A polar research journal could bring photographs, coordinates and observations from a field trip into one place.'],
 heritage:['dancer','Living traditions','The rhythm of creation','Study the circle of flames, the lifted foot and the balance of the bronze. The artwork is a contemporary interpretation of Nataraja.'],
 health:skin?['skin','Anatomy study','Beneath the surface','Select a layer to see its location on an illustrative model.']:head?['brain','Anatomy study','A map of the brain','Explore how a teaching atlas could move between a whole organ and its fine detail.']:['heart','Anatomy study','Inside the heart','Explore an example of how a learner could examine the shape and structure of an organ.'],
 robotics:['horizon','Design study','A closer look at the humanoid','Explore three features of a proposed Rv5 learning companion.'],
 cloud:['cloud','Rv5 Cloud','From device to data centre','Follow a field note through a sample cloud workflow.']
 };
 const [im,tag,h,p]=stories[mode]||[photo(f,...path.slice(1)),'Research direction',f.title,f.body];
 const list={
  space:[['Orbit','A satellite records a view of a coastline for a class to study.'],['Ground','An archive keeps the image alongside its date, scale and observation details.'],['Classroom','Students trace the outline of the coast, then compare it with a second image taken years later.']],
  silicon:[['Capture','A camera sensor turns incoming light into a grid of electrical signals.'],['Process','An image processor uses those readings to build a colour picture.'],['Display','A display controller sends the picture to the screen, where you can zoom in on a single detail.']],
  robotics:[['Vision','A depth camera could locate the object a learner points towards.'],['Listening','A visible indicator would show when voice input is active.'],['Touch','Pressure sensors would help the hand adjust its grip on different objects.']],
  cloud:[['Device','Field notes remain on the device when a connection drops.'],['Sync','After reconnection a queue checks which revisions need review.'],['Archive','The shared archive keeps the approved revision and its source together.']],
  health:path[2]==='Skin'?[['Epidermis','Explore the outer surface of the skin.'],['Dermis','Locate hair follicles and supporting tissue in the illustration.'],['Hypodermis','Compare the tissue beneath the skin with the layers above it.']]:head?[['Overview','Begin with a side view and note the shape of the whole brain.'],['Detail','Look closely at the repeating folds of the surface.'],['Study','Sketch a shape you recognise and compare it with a labelled atlas.']]:[['Overview','Start with the complete shape of the heart.'],['Detail','Compare the paths of the vessels at the top of the model.'],['Study','Switch to the anatomy directory for a closer look at the other systems.']]
 }[mode];
 const custom=({education:['project','learning'],mobility:['project','travel'],ai:['project','nexus'],earth:['project','material'],heritage:['project','martanda'],consumer:['innovation'],industry:['project','material'],silicon:['innovation']})[mode];
 const isSkin=mode==='health'&&skin;
 const phase=isSkin?Math.max(0,list.findIndex(x=>x[0]===path[3])):0;
 return `<section class="section split fieldstudy ${mode}" data-phase="${phase}"><div class="studyart">${isSkin?pic('skin','Illustrative skin layers')+'<i class="layerFocus"></i>':pic(im)}${mode==='architecture'?'<div class="drawing"></div>':''}${mode==='robotics'?'<i class="beacon"></i>':''}</div><div>${eyebrow(tag)}<h2>${h}</h2><p>${p===f.body&&path.length===1?f.task:p}</p>
 ${mode==='architecture'?'<label>Drawing to concept<input aria-label="Drawing to concept" id="reveal" type="range" min="0" max="100" value="53"></label>':''}
 ${list?`<div class="tabs details">${list.map(([label,note],i)=>`<button data-step="${i}" data-note="${esc(note)}" aria-pressed="${i===phase}">${label}</button>`).join('')}</div><p id="detail" aria-live="polite">${list[phase][1]}</p>`:''}
 ${custom?link(route(...custom),custom.length===1?'Explore product studies':'Open interactive study','inline'):link(route('contact','partner',...path),'Discuss this direction','inline')}</div></section>`
}
function selectBlock(n,label,opts,value){
 return `<label>${label}<select name="${n}">${opts.map(o=>{const [v,t]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${v===value?'selected':''}>${esc(t)}</option>`}).join('')}</select></label>`
}
function servicesPage(key){
 const s=services.find(x=>x[0]===key);
 if(s)return cover('Services',s[1],s[2],s[5],link('#/contact/'+key,'Start a brief'))+`<section class="section">${blockTitle('How we work','Project stages')}<div class="steps">${['Understand the task','Make and test','Review together'].map((v,i)=>`<div><small>0${i+1}</small><h3>${v}</h3><p>${[s[4],'We agree on an example journey, try it with the people it serves and document the points of friction.','Review the findings and agree on what to change next.'][i]}</p></div>`).join('')}</div><h3>What you receive</h3><p>${s[3]}</p>${link('#/services','All services','inline')}</section>`+invitation('Tell us about your project.','#/contact/'+key,'Start a brief');
 return cover('Services','Design & research.','We work with organisations on digital experiences, from an initial research question to a tested interface.','design',link('#/contact/design','Start a project'))+`<section class="section">${blockTitle('Available today','Work with Rv5')}${services.map(([k,n,d,l],i)=>`<article class="service"><small>0${i+1}</small><div><h3>${n}</h3>${link('#/services/'+k,'How it works','inline')}</div><div><p>${d}</p><b>${l}</b></div>${link('#/contact/'+k,'Start a brief','cta soft','up')}</article>`).join('')}</section>`+invitation();
}
function founderPage(){return founder()+`<section class="section split editorial"><div>${eyebrow('Gaurishankar Vhadle')}<h2>How the work began.</h2></div><div><p>As a BTech student, Gaurishankar built a learning dashboard, an interactive history of India and a materials catalogue. Each started with the same design question. When people face a lot of information, how can a screen help them decide what to do next?</p><p>That question now shapes Rv5’s design and research work. His longer-term ambition is a place where learners can return at any age, from the first stories they hear at home to independent research.</p>${link('#/innovation','Explore the projects','inline')}</div></section>`+invitation('Contact the founder.','#/contact/founder','Write to Rv5')}
function aboutPage(vision=false){
 return cover(vision?'Our vision':'About Rv5 UKSAG',vision?'From India to the universe.':'A family name.<br>A shared purpose.',vision?'One vision. Infinite possibilities. We want learners to follow an idea across disciplines, from the material in a chip to the world seen from orbit.':'Rv5 UKSAG is an Indian design and research venture founded by Gaurishankar Vhadle. Our name honours Rajshri Vhadle and five sisters.',vision?'space':'campus',link(vision?'#/industries':'#/founder',vision?'Explore industries':'Meet our founder'))+
 `<section class="section split editorial"><div>${eyebrow('Beyond Every Horizon')}<h2>Anantam Atikramya</h2></div><div><p>Education comes first at Rv5. Our idea for Rv5 Gnyana Vishwavidhyalaya brings the Gurukul, the library and the laboratory into one lifelong learning community.</p><p>Our current services are digital product design and user research. The industries, future campus and product studies show our longer-term interests.</p>${link('#/industries/education','Explore the education vision','inline')}</div></section>`+
 (vision?fieldStudy(fields.heritage,['heritage']):founder(false))+invitation()
}


function innovation(){
 return designLab()+`<section class="section studies">${blockTitle('Project lab','Try our projects')}<p>Interactive studies and BTech projects, rebuilt with sample data. Refresh the page to start again.</p><div class="projectList">${projects.map(([k,n,im,d])=>`<a href="#/project/${k}">${pic(im)}<div><h3>${n}</h3><p>${d}</p></div>${icon('up')}</a>`).join('')}</div></section>`+invitation()
}
function product(key){
 const i=products.findIndex(x=>x[0]===key);if(i===-1)return missing();
 const [im,n,p,h,desc]=products[i],next=products[(i+1)%products.length];
 return `<section class="section split object"><div>${eyebrow('Unreleased design concept')}<h1>${n}</h1><p>${p}</p>${link('#/innovation','All concepts','inline')}</div>${pic(im,n,true)}</section>
 <section class="section split editorial"><h2>${h}.</h2><div><p>${desc}</p>${link(i===3?'#/project/travel':'#/industries/silicon',i===3?'Try Rv5 Travel':'Explore electronics','inline')}</div></section>`+invitation('Next concept','#/product/'+next[0],next[1])
}
function demo(k){
 const i=projects.findIndex(x=>x[0]===k);if(i<0)return missing();
 const [,n,im,d]=projects[i],next=projects[(i+1)%projects.length];
 return `<section class="section split formpage demo"><div>${eyebrow('Project lab · Sample data')}<h1>${n}</h1><p>${d}</p>${pic(im)}${link('#/innovation','All projects','inline')}</div><div class="box" id="study"></div></section>`+invitation('Next project','#/project/'+next[0],next[1])
}
function initDemo(k){
 const box=$('#study'), dropdown=(l,o)=>selectBlock(l,l,o), action=(k,n)=>`<button class="cta soft" id="${k}">${n}</button>`,check=(v)=>`<label class="check"><input type="checkbox">${v}</label>`;
 const components={
  skill:dropdown('Skill',['Interface design','Field research','Data analysis'])+check('Share mentor feedback'),
  travel:dropdown('Start',['Car · 45 min','Train · 30 min'])+dropdown('Crossing',['Ferry · 35 min','Coastal bus · 60 min'])+dropdown('Final connection',['Shuttle · 20 min','Metro · 15 min']),
  nexus:dropdown('Stock item',['Drawing kits','Sensor modules','Paper packs'])+'<label>Quantity<input type="number" value="3" min="1" step="1"></label>',
  martanda:dropdown('Source',['Courtyard drawing','Oral account','Compare both'])+check('Contributor permits a public excerpt'),
  learning:dropdown('Study path',['Vedic oral traditions','Indian architecture','Astronomy']),
  history:dropdown('Choose a period',['Maurya Empire','Chola dynasty','Indian independence movement']),
  material:dropdown('Material',['Azurite crystals','Bauxite','Asphalt'])+'<label>Weight in kilograms<input type="range" value="5" min="1" max="50"></label>'
 };
 box.innerHTML=components[k]+'<output aria-live="polite"></output>'+(k==='nexus'?action('issue','Issue stock')+action('undo','Undo last issue')+'<ol></ol>':k==='learning'?action('advance','Complete step')+action('restart','Reset'):'')+'<p class="fine">This demonstration uses illustrative data. Changes stay on this page.</p>';
 const inventory=[12,20,8],history=[],done=[0,0,0],task=[['Listen to a verse','Mark repeated phrases','Reflect on the rhythm'],['Sketch a courtyard','Compare two arches','Write a caption'],['Observe the sky','Find a constellation','Record three nights']];
 const input=$('input',box),selects=$$('select',box),sel=()=>selects[0].selectedIndex;
 function refresh(){
  const [a,b,c]=selects.map(s=>s.selectedIndex);let r='';
  if(k==='skill')r=['Learning dashboard\nMobile flow and lesson prototype','Coastal transfer study\nField notes and route map','Workshop inventory\nStock movement chart'][a]+'\n\n'+(input.checked?['Mentor comment — The next lesson is visible without scrolling.','Mentor comment — The map reveals a confusing turn.','Mentor comment — The data accounts for returned items.'][a]:'Mentor feedback is private.');
  if(k==='travel'){const m=[45,30][a]+[35,60][b]+[20,15][c]+20;r=selects.map(s=>s.selectedOptions[0].text.split(' ·')[0]).join(' → ')+'\n'+Math.floor(m/60)+' h '+m%60+' min, including two 10-minute transfers.'}
  if(k==='nexus'){
   const q=input.valueAsNumber,ok=Number.isInteger(q)&&q>0&&q<=inventory[a];
   r=inventory[a]+' available\n'+(ok?(inventory[a]-q)+' after this issue':'Enter a quantity within stock.');
   $('#issue').disabled=!ok;$('#undo').disabled=!history.length;
   $('ol',box).innerHTML=history.map(x=>'<li>'+x.name+' · '+x.q+' issued</li>').join('')
  }
  if(k==='martanda')r=(a!==1?'Drawing — an entrance faces east.\n':'')+(a!==0?(input.checked?'Oral account — a visitor remembers the north gate on festival days.':'Oral account — excerpt withheld.'):'')+'\n\nFictional sources for an archive design study.';
  if(k==='learning'){r=done[a]+' of 3 complete\n'+(task[a][done[a]]||'All activities complete.');$('#advance').disabled=done[a]===3}
  if(k==='history')r=['Ashoka’s inscriptions\nWho could read a message carved on a pillar?','Thanjavur\nWhat would a ground plan miss about a walk through a temple courtyard?','The Salt March\nTrace the journey from Sabarmati to Dandi on a map.'][a];
  if(k==='material'){const price=[850,35,48][a];r=input.value+' kg × ₹'+price+'\nIllustrative estimate · ₹'+(input.value*price).toLocaleString('en-IN')}
  $('output',box).textContent=r
 }
 box.oninput=refresh;
 if(k==='nexus'){
  $('#issue').onclick=()=>{const i=sel(),q=input.valueAsNumber;inventory[i]-=q;history.push({i,q,name:selects[0].value});refresh()};
  $('#undo').onclick=()=>{const {i,q}=history.pop();inventory[i]+=q;selects[0].selectedIndex=i;refresh()}
 }
 if(k==='learning'){$('#advance').onclick=()=>{done[sel()]++;refresh()};$('#restart').onclick=()=>{done[sel()]=0;refresh()}}
 refresh()
}
const contactOptions=[['general','General enquiry','How can we help?'],['learn','Enrolment enquiry','What would you like to study? Please exclude personal details about children.'],...services.map(s=>[s[0],s[1],s[4]]),['partner','Partnership or research','What would you like to explore together?'],['careers','Career interest','What are your interests? Add a public portfolio link if you wish.'],['founder','Founder’s office','What would you like to ask Gaurishankar?'],['community','Community initiatives','Which community and initiative would you like to discuss?']];
function contact(path){
 const k=path[0],tail=path.slice(1),f=fields[tail[0]],role=new URLSearchParams(location.hash.split('?')[1]).get('role');
 const interest=validPath(tail)?names(tail).join(' › ')+(k==='careers'&&/^[012]$/.test(role)&&f.roles[role]?' · '+f.roles[role]:''):'';
 return `<section class="section split formpage"><div>${eyebrow('Contact Rv5')}<h1>Control Center</h1><p>Start a conversation with Rv5 UKSAG.</p>
 <div class="address">${link('mailto:'+mail,mail,'inline','mail')+link('mailto:careers@rv5.in','careers@rv5.in','inline','mail')+link(firm,'Company LinkedIn','inline','up')+link(founderLink,'Founder LinkedIn','inline','up')}</div>${pic('control','Control Center design concept')}</div>
 <form class="box" id="brief" method="dialog"><h2>Start an enquiry</h2>${selectBlock('topic','Topic',contactOptions,k)}
 <label>Area of interest<input name="interest" maxlength="240" value="${esc(interest)}" placeholder="Optional industry, subject or role"></label>
 <label>Name or organisation<input name="person" autocomplete="name" maxlength="90" required pattern=".*\\S.*"></label>
 <label><span id="prompt"></span><textarea rows="4" required name="note" maxlength="1100"></textarea></label>
 <button class="cta" type="submit">Review message ${icon('arrow')}</button>
 <p class="fine">This creates a draft in your browser. You decide when to send it from your email app.</p>
 <div id="review" hidden><label>Draft for <strong id="to"></strong><textarea rows="8" readonly></textarea></label><div class="buttons"><a href="mailto:${mail}" class="cta">Open email app</a><button type="button" class="inline" id="copy">Copy draft</button></div><p role="status"></p></div></form></section>`
}
function brief(){
 const f=$('#brief'),s=f.elements.topic,review=$('#review'),out=$('textarea',review);
 const prompt=()=>{$('#prompt').textContent=contactOptions.find(o=>o[0]===s.value)[2];review.hidden=true;f.elements.note.setCustomValidity('')};
 f.oninput=prompt;prompt();
 f.onsubmit=e=>{
  e.preventDefault();
  const {person,interest,note}=f.elements;if(!note.value.trim()){note.setCustomValidity('Enter a short message.');note.reportValidity();return}
  const topic=s.selectedOptions[0].text,addr=s.value==='careers'?'careers@rv5.in':mail;
  $('#to').textContent=addr;
  out.value='Hello Rv5 UKSAG,\n\n'+topic+' from '+person.value.trim()+(interest.value.trim()?'\n'+interest.value.trim():'')+'\n\n'+note.value.trim();
  $('a',review).href='mailto:'+addr+'?subject='+encodeURIComponent('Rv5 · '+topic)+'&body='+encodeURIComponent(out.value);review.hidden=false;$('[role=status]').textContent='';out.focus();review.scrollIntoView({block:'nearest'})
 };
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value);$('[role=status]').textContent='Copied.'}catch{out.select();$('[role=status]').textContent='Use Copy to copy the selected draft.'}}
}
function privacy(){
 return `<section class="section docs"><h1>Privacy & credits</h1><h3>Using this site</h3><p>Search, interactive examples and enquiry drafts run on your device. Your browser may keep your navigation choices in its history. The opening sequence uses session storage to remember that you have seen it. Saved career paths stay in local browser storage. The site includes no analytics scripts. A hosting provider may log visits.</p><h3>Getting in touch</h3><p>Opening an email draft transfers the contents to your chosen mail app. You choose whether to send it. Please leave sensitive information out of enquiries. External links, including LinkedIn, follow their own privacy practices.</p><h3>About the work</h3><p>Digital design and research are the services currently presented for commission. The 22 industries describe the Rv5 vision. Product, facility and research imagery includes AI-generated concepts. Career examples are illustrative.</p><h3>Credits</h3><p>Rv5 supplied the emblem and founder portrait. Globe outlines use public-domain <a href="https://www.naturalearthdata.com/">Natural Earth</a> data. Subject images link to their Wikimedia Commons records. See <a href="credits.csv">the image credits</a> for the full list. Third-party reference images and films are for private design review only. DM Sans is included under the SIL Open Font License.</p></section>`
}
const missing=()=>`<section class="section"><h1>Page not found</h1>${link('#/','Return home')}</section>`;
function render(){
 const start=document.activeElement!==document.body;
 cleanup.splice(0).forEach(fn=>fn());closeNav();if(find.open)find.close();if($('#viewer').open)$('#viewer').close();if($('#movie').open)$('#movie').close();
 try{current=location.hash.replace(/^#\/?/,'').split('?')[0].split('/').filter(Boolean).map(decodeURIComponent)}catch{current=['missing']}
 const [k,...path]=current;
 const key=path[0];let content;
 switch(k){
  case undefined:content=home();break;
  case 'industries':content=!key?directory():key==='theme'&&groups.includes(path[1])?directory(path[1]):industry(path);break;
  case 'technology':content=cover('Technology','Intelligent systems.','Explore the connections between a chip, a cloud platform and a machine that can sense its surroundings.','mind',link('#/industries/ai','Explore software & AI'))+`<section class="section">${blockTitle('Technology directions','Explore the fields')}<div class="cards three">${tech.map(v=>card(fields[v])).join('')}</div></section>`+designLab()+invitation();break;
  case 'services':content=servicesPage(key);break;
  case 'founder':content=founderPage();break;
  case 'about':case 'vision':content=aboutPage(k==='vision');break;
  case 'careers':content=career(path);break;
  case 'innovation':content=innovation();break;
  case 'product':content=product(key);break;
  case 'project':content=demo(key);break;
  case 'contact':content=contact(path);break;
  case 'privacy':content=privacy();break;
  case 'campus':content=campus(true);break;
  case 'learn':content=college();break;
  case 'library':content=library();break;
  case 'heritage':case 'time':content=past(k==='time');break;
  case 'gallery':content=gallery(key);break;
  default:content=missing()
 }
 main.className='view-'+(k||'home');main.innerHTML=content;if(k==='innovation'){$('.lab h2').outerHTML='<h1>Designed by Rv5</h1>'}
 if(!k){
  slide(0);cleanup.push(spinningGlobe($('#planet')));
  let touch;$('.hero').ontouchstart=e=>touch=e.touches[0];$('.hero').ontouchend=e=>{if(!touch)return;const dx=touch.clientX-e.changedTouches[0].clientX;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(touch.clientY-e.changedTouches[0].clientY))slide(slidesIndex+Math.sign(dx))}
 }
 if($('.product'))model(0);
 if($('#query')){
  const input=$('#query');input.oninput=()=>{const q=norm(input.value);$('.directory .cards').hidden=!!q;$('.directory .results').hidden=!q;if(q)results(q,$('.directory .results'),path[1])}
 }
 if($('#study'))initDemo(key);if($('#brief'))brief();activate();
 if($('#dive'))$('#dive').oninput=descend;
 if($('#reveal'))$('#reveal').oninput=e=>$('.drawing').style.width=(100-e.target.value)+'%';
 document.title=(!k?'From atoms to the cosmos':($('h1',main)||$('h2',main))?.innerText.replace(/\n/g,' '))+' — Rv5 UKSAG';
 $$('header nav>*').forEach(n=>n.classList.toggle('current',(n.dataset.toggle||n.getAttribute('href')?.slice(2))===k));
 window.scrollTo({top:0,behavior:'instant'});if(start)main.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(e.target===shade)closeNav();
 if(!b)return;
 if(b.matches('a')){
  if(b.getAttribute('href')==='#content'){e.preventDefault();main.focus();return}if(b.getAttribute('href')==='#panel-start'){e.preventDefault();$('#panel-start').scrollIntoView({behavior:reduced?'instant':'smooth'});return}
  if(find.open)find.close();closeNav();
  if(b.hash&&b.hash===location.hash){e.preventDefault();window.scrollTo({top:0,behavior:'instant'})}
 }
 const d=b.dataset;
 if(d.toggle)showPanel(d.toggle,b);
 if(d.level!==undefined)setTree(b);
 if(d.slide!==undefined)slide(+d.slide);
 if(d.spot!==undefined){$$('[data-spot]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('#featured').innerHTML=grid(spotlights[d.spot])}
 if(d.product!==undefined)model(+d.product);
 if(d.step!==undefined){$$('[data-step]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('.fieldstudy').dataset.phase=d.step;$('#detail').textContent=d.note}
 switch(d.do){
  case 'previous':slide(slidesIndex-1);break;
  case 'next':slide(slidesIndex+1);break;
  case 'search':search();break;
  case 'closefind':find.close();break;
  case 'close':closeNav(true);break;
  case 'top':window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});break;
  case 'story':playStory();break;
  case 'intro':closeNav();window.scrollTo({top:0,behavior:'instant'});intro(true);break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(openNav)closeNav(true);if(!$('#opening').hidden)$('#skipintro').click()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();search()}
 if(!$('#opening').hidden&&e.key==='Tab'){e.preventDefault();$('#skipintro').focus();return}if(openNav&&e.key==='Tab'){
  const items=$$('a,button',panel),i=items.indexOf(document.activeElement);
  if(i<0||(!e.shiftKey&&i===items.length-1)||(e.shiftKey&&i===0)){e.preventDefault();items[e.shiftKey?items.length-1:0].focus()}
 }
});
find.onclick=e=>{if(e.target===find){const a=find.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)find.close()}};
window.addEventListener('hashchange',render);
window.addEventListener('resize',()=>{if(openNav==='mobile'&&innerWidth>995)closeNav()});
'use strict';
const lookup=p=>record[p.join('|')], sameStart=(x,p)=>p.every((v,i)=>x[i]===v);
const below=p=>topics.filter(x=>sameStart(x,p)),asset=v=>'media/'+v+'.webp';
const morePages=[['Vishwavidhyalaya','learn'],['Vedic Eternal · Books & scholars','library'],['Headquarters & manufacturing','campus'],['Temple preservation','heritage'],['Time machine','time'],['Visual collection','gallery']];
function goOut(url,label){return `<a class="inline" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ${icon('up')}</a>`}
const blocks=[
 ['Aerospace','vidya8','Aircraft, orbital vehicles and space science','space'],['Automotive','vidya9','Vehicle design and manufacturing','mobility'],['Rail','vidya10','Trains, stations and underground mobility','mobility','Land','Rail & road','Trains'],['Silicon','vidya11','Wafer fabrication, packaging and electronics','silicon'],['Robotics','vidya12','Manipulation, locomotion and automated assembly','robotics'],['Data centres','vidya13','Infrastructure for computing and storage','cloud','Core infrastructure','Compute','Data centres'],['Devices','vidya14','Phones, laptops and personal technology','silicon','Electronics','Consumer devices'],['Research','vidya15','Interdisciplinary science and product research','education','Higher education','Research labs']
];
function campus(full=false){
 return `<section class="campusHero ${full?'large':''}"><div>${eyebrow('Rv5 UKSAG · Architectural concept')}<${full?'h1':'h2'}>One campus.<br>Eight districts.</${full?'h1':'h2'}><p>Seen from above, the gold and silver wings form the Rv5 monogram. Our proposed headquarters brings classrooms, laboratories and manufacturing halls together around a central park.</p>${full?'':link('#/campus','Visit the campus','cta white')}</div></section>`+(full?`<section class="section"><div class="tabs" id="districts">${blocks.map(([n],i)=>`<button data-district="${i}">${n}</button>`).join('')}</div><div id="district"></div></section>`+galleryRow(['v6','v7','v8','v9','v25'],'Campus and architecture')+invitation('Explore the proposed research campus.','#/learn','Explore education'):'')
}
function district(i){
 const [n,img,caption,...path]=blocks[i];
 $('#district').innerHTML=`<div class="split studio">${pic(img,n,true)}<div>${eyebrow('District '+pad(i+1)+' · Campus concept')}<h2>${n}</h2><p>${caption}.</p>${link(route('industries',...path),'Explore '+n)}</div></div>`;
 $$('[data-district]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.district===i))
}
function byKey(key){return topics.find(t=>lookup(t)[0]===key)}
function toStudy(key,name){const p=byKey(key);return link(route('industries',...p),name||p[3],'inline')}
const archiveLabel=i=>labels[i], archiveFile=i=>'media/archive/'+i+(i[0]==='v'?'.mp4':'.webp');
function thumb(i){return `<button class="thumb" data-asset="${i}"><img loading="lazy" alt="" src="media/archive/${i}.webp"><span>${i[0]==='v'?icon('play'):icon('up')} ${esc(labels[i])}</span></button>`}
function galleryRow(ids,h='Visual references'){
 if(!ids.length)return '';
 return `<section class="section references">${blockTitle('Private preview · Supplied references',h,link('#/gallery','All references','inline'))}<div class="filmstrip">${ids.map(thumb).join('')}</div></section>`
}
function gallery(k){
 const keys=Object.keys(pins),ids=keys.includes(k)?pins[k]:Object.keys(labels);
 return `<section class="section">${eyebrow('Private preview · Reference library')}<h1>Visual collection</h1><p class="stand">Original third-party designs and footage for discussion. Claims and logos belong to the references. Publication rights are unverified.</p><div class="filters"><label>Division<select id="archiveCategory"><option value="">All collections</option>${keys.map(x=>`<option value="${x}" ${k===x?'selected':''}>${fields[x]?.name||'Identity'}</option>`).join('')}</select></label><label>Format<select id="archiveKind"><option value="">Images and films</option><option value="image">Images</option><option value="video">Films</option></select></label><label>Find a reference<input id="archiveQ" type="search"></label></div><p role="status" id="found"></p><div class="shelf">${ids.map(thumb).join('')}</div></section>`
}
function light(i){
 const el=$('#viewer'),items=$$('[data-asset]:not([hidden])').map(x=>x.dataset.asset),pos=items.indexOf(i);
 const vid=i[0]==='v';
 el.innerHTML=`<div class="cinema">${vid?`<video src="${archiveFile(i)}" controls muted playsinline autoplay></video>`:`<img src="${archiveFile(i)}" alt="${esc(labels[i])}">`}</div><div class="viewtitle"><div><small>Private reference · ${vid?'V'+i.slice(1):'I'+i}</small><h3>${esc(labels[i])}</h3></div><div>${btn('lastref','back','Previous reference')+btn('nextref','arrow','Next reference')+btn('closeviewer','close','Close reference')}</div></div>`;
 if(!el.open)el.showModal();
 el.onclose=()=>el.replaceChildren();
 const step=n=>light(items[(pos+n+items.length)%items.length]);
 $('[data-do=closeviewer]',el).onclick=()=>el.close();$('[data-do=lastref]',el).onclick=()=>step(-1);$('[data-do=nextref]',el).onclick=()=>step(1);
 el.onkeydown=e=>{if(e.target.tagName!=='VIDEO'&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1)}
}
const refs={
 'Skin':'v13','Dermatology':'v13','Dermis':'v13','Epidermis':'v13','Hypodermis':'v13','Dentistry':'v12','Teeth':'v12','Head & brain':'11 12 129','Heart & circulation':'4 119 124','Clinical specialties':'v12 v13 21','Earth systems':'131','Digital twins':'v26','Data centres':'v26 154 155 156 157 160','SaaS':'159','Land':'v20 71 72 81','Cars':'v20 28 73','Freight':'v19 43 46 85','Aviation':'v17 145 147','Marine transit':'v19 43 111','Cargo ships':'v19 43','Ferries':'46','Ports':'v19 46','Launch programmes':'108 117 149','Orbital transport':'108 117','Living beyond Earth':'151 152 153','Clothing':'v22 v24','Shoes':'55','Jackets':'v22 v24','Dresses':'v24','Accessories':'162 165 166','Watches':'v21 64','Furniture':'v16 45','Personal devices':'v21 64','Petroleum':'100 101 103 105 110 113 114 115 118','Monuments':'v11 218','Temples':'170 211 218 234 237 239 261','Wildlife':'135 137 138 139 140','Vedic learning':'192 193 225 226 262 263','Market education':'v23','Construction':'v5 v7 v15 v25','Research labs':'19 20 24 27','Language & speech':'164','Connectivity':'163','Architecture':'v4 v5 v6 v7','Transport':'v19'
};
const priority={architecture:'v4 v5 v6 v7 v8 v9 v15 v25',health:'v13 v12',ai:'v1 v2 v3',media:'v14',consumer:'v16 v21 v22 v24',mobility:'v17 v19 v20',heritage:'v11',finance:'v23',environment:'v10',cloud:'v26'};
function relevant(path){
 if(path.length===1)return [...new Set([...(priority[path[0]]||'').split(' '),...(pins[path[0]]||[])].filter(Boolean))].slice(0,18);
 for(let j=path.length-1;j;j--)if(refs[path[j]])return refs[path[j]].split(' ');
 return []
}
function diagram(row,mini=false){
 const [uid,,im,,steps]=row,[a,b,c]=steps.split('|');
 const code=Number(uid.match(/\d+/)[0]),p=code%3===0?'M75 145 Q200 10 325 145 T575 145':code%3===1?'M75 145 L200 70 L325 145 L450 70 L575 145':'M75 145 H575';
 return `<div class="diagram ${mini?'mini':''}" style="--tint:${178+code*11%91}"><svg viewBox="0 0 650 290" role="img" aria-label="${esc(steps.replaceAll('|',', '))}"><path d="${p}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 8"/>
 ${[a,b,c].map((n,i)=>`<g style="--offset:${i}"><circle cx="${75+250*i}" cy="145" r="53" stroke="currentColor" stroke-opacity=".3" fill="#102b4e"/><circle cx="${75+250*i}" cy="145" r="41" fill="none" stroke="currentColor" stroke-width="2"/><text x="${75+250*i}" y="154" fill="white" font-size="26" text-anchor="middle">0${i+1}</text><text x="${[99,325,551][i]}" y="242" fill="white" font-size="25" text-anchor="middle">${esc(n)}</text></g>`).join('')}
 <circle fill="#ffe6b1" r="8"><animateMotion dur="${3+code%3}s" repeatCount="indefinite" path="${p}"/></circle></svg></div>`
}
function visual(row,mini=false){
 if(!row[2])return diagram(row,mini);
 const [uid,,v]=row;
 return `<div class="visual ${mini?'mini':''} ${v.startsWith('archive/')?'referencePhoto':''}">${pic(v,'',!mini)}${!mini&&v.startsWith('archive/')?' <span>Supplied reference</span>':''}</div>`
}
function presentation(p){
 const rows=below(p).map(lookup),chosen=[...rows.filter(r=>r[2]&&!r[2].startsWith('archive/')),...rows.filter(r=>!r[2]||r[2].startsWith('archive/'))];
 if(p.length===4)return visual(lookup(p),true);
 return `<div class="quilt">${chosen.slice(0,3).map(r=>visual(r,true)).join('')}</div>`
}
function chapterCard(p){
 let h=p.at(-1),t=below(p);
 return `<a href="${route('industries',...p)}" class="chapterCard">${presentation(p)}<div><h3>${h}</h3>${icon('up')}</div><p>${p.length===4?esc(lookup(p)[1].split('. ')[0].replace(/\.$/,'')+'.'):t.length+' subjects · '+t.slice(0,3).map(v=>v[3]).join(' / ')}</p></a>`
}
function cross(p){
 const [id,a,b,t]=p;
 let rows=[];
 if(id==='education'||id==='heritage'){
  rows.push(['Vedic Eternal','library'],['Temple conservation','heritage'],['Explore enrolment','learn']);
  if(a==='Science parks')rows.unshift(['Time machine','time'])
 }
 if(['industry','robotics','mobility','silicon','cloud','architecture'].includes(id))rows.push(['Manufacturing campus','campus']);
 if(id==='earth'&&p.length<4)rows.push(['Ore specimens','industries/earth/Minerals%20%26%20ores/Metals/Ores'],['Tunnels','industries/earth/Mining/Underground%20engineering/Tunnels'],['Shafts','industries/earth/Mining/Underground%20engineering/Shafts']);
 return rows.length?`<div class="crosslinks">${rows.map(([name,k])=>link('#/'+k,name,'inline')).join('')}</div>`:''
}
function industry(path){
 if(!validPath(path))return missing();
 if(path.length===4)return focusPage(path);
 let [id,a,b]=path,f=fields[id],h=b||a||f.name,g=f.groups;
 const next=b?g[a][b]:Object.keys(a?g[a]:g),rec=below(path);
 const sub=!a?f.body:b?'Explore '+rec.length+' subjects in '+b.toLowerCase()+'. '+rec.slice(0,2).map(x=>lookup(x)[1].split('. ')[0].replace(/\.$/,'')+'.').join(' '):'Follow '+rec.length+' subjects through '+next.join(', ')+'. '+lookup(rec[0])[1].split('. ')[0].replace(/\.$/,'')+'.';
 let extra=!a&&['water','cloud','architecture','silicon','space','robotics'].includes(id)?fieldStudy(f,path):'';
 return breadcrumbs(path)+`<section class="branchhead ${!a?'mainbranch':''}"><div>${eyebrow(a?f.short+' · '+(b?'Specialty':'Discipline'):'Industry vision')}<h1>${h}</h1><p>${esc(sub)}</p>${link('#panel-start','Explore '+(b?'subjects':a?'specialties':'disciplines'),'cta','down')}${cross(path)}</div>${a?presentation(path):pic(f.img,'',true)}</section><section class="section" id="panel-start">${blockTitle(f.short,b?'Choose a subject':a?'Choose a specialty':'Explore disciplines',link(route('careers',...path),'Explore careers','inline'))}<div class="chaptergrid">${next.map(n=>chapterCard([...path,n])).join('')}</div></section>`+
 (b?`<section class="projectprompt">${eyebrow('Research exercise · '+h)}<h3>${f.ideas[b]}</h3>${link(route('contact','partner',...path),'Discuss a project','inline')}</section>`:'')+extra+galleryRow(relevant(path))+`<section class="section">${blockTitle('Across Rv5','Connected fields')}${grid(f.links)}</section>`+invitation('Find your field. ',route('careers',...path),'Explore careers')
}
const flowNotes={
 earth40:'Compare ore samples with the same grade but different grain sizes. How might the material around the valuable mineral affect its recovery?',
 robotics29:'Imagine lifting a foot onto a step. Follow the way the hip and knee bend, then watch how the ankle allows the sole to meet the surface.',
 consumer22:'Compare linen and silk cut from one pattern. Where does the skirt hold its shape and where does it fall into folds?'
};
const details={
 'Ores':[['Copper minerals','Green bands can signal copper-bearing minerals. A laboratory test is needed to confirm composition.','ore'],['Bauxite','Bauxite is a rock containing aluminium-bearing minerals. Its colour can vary with the amount of iron present.','mine1'],['Gold','A native gold crystal is a mineral specimen. Most gold in ore is far less visible.','facts/earth2']],
 'Leg joints':[['Knee','A hinge changes the angle between the upper and lower leg.','mine10'],['Foot placement','The foot needs a clear landing area for the next step.','mine9'],['Gait','Walking joins individual joint movements into a repeating pattern.','mine8']],
 'Dermis':[['Papillary layer','The thin upper region meets the epidermis in a wavy boundary. Small blood vessels here support the skin above.','anat8'],['Reticular layer','Thicker bundles of collagen and elastic fibres form the deeper supporting region.','anat10'],['Sweat glands','A coiled gland and its duct make a path toward the skin surface.','anat11']],
 'Epidermis':[['Surface','The outermost layer is made of flattened, keratin-rich cells.','anat7'],['Cell renewal','Cells produced near the base mature as they travel towards the surface.','skin'],['Boundary','The connective tissue directly underneath belongs to the dermis.','anat8']],
 'Hypodermis':[['Fat tissue','Clusters of fat cells store energy and help insulate the body.','anat9'],['Position','Find the yellow region beneath the two layers of skin.','skin']],
 'Skull':[['Cranium','The curved bones around the brain form a protective case.','anat1'],['Coverings','Between bone and brain are three membranes known as the meninges.','anat3'],['Brain','The cerebrum occupies most of the space inside the cranium.','anat0']],
 'Brain':[['Cerebrum','The large folded region participates in perception, language and voluntary movement.','anat0'],['Cerebellum','The blue region helps coordinate balance and the timing of movements.','anat4'],['Brainstem','The gold region carries signals to and from the spinal cord.','anat5']],
 'Tunnels':[['Portal','A portal is the opening where the passage reaches the surface.','facts/architecture11'],['Passage','The tunnel extends along the rock. Its route can include a gentle gradient.','mine2'],['Survey','Surveyors compare the position of the passage with its planned line.','mine6']],
 'Shafts':[['Surface','A headframe stands above the opening at the mine surface.','facts/earth19'],['Vertical opening','Look down the shaft. The long axis connects different depths.','mine3'],['Level','A horizontal gallery branches away at a particular depth.','mine2']],
 'Bipedal walking':[['Support','The robot transfers weight to the support foot.','mine9'],['Swing','The opposite knee bends so the foot can move forward.','mine10'],['Contact','A new foothold starts the next weight transfer.','mine8']],
 'Data centres':[['Compute','Processors share the work of running applications.','chip4'],['Racks','Racks group servers with network and power connections.','vidya13'],['Facility','A building supports the computing floor with cooling and power systems.','facts/cloud0']],
 'Lithography':[['Wafer','The process begins with a flat surface and a light-sensitive film.','chip7'],['Exposure','An optical system transfers a pattern into the film.','chip8'],['Inspection','Metrology checks the printed features against the design.','chip12']],
 'Cargo ships':[['At port','The terminal groups containers for loading.','facts/mobility45'],['At sea','A vessel carries cargo between ports.','goods8'],['Handover','A container can continue its route by truck or rail.','facts/mobility46']],
 'Jackets':[['Outer shell','A shell sets the jacket’s silhouette and surface finish.','goods1'],['Textile','A close look at the weave reveals the organisation of the fibres.','facts/consumer4'],['Closure','Interlocking teeth turn a slider into a reversible fastening.','zipper']],
 'Rocket research':[['Assembly hall','A proposed aerospace district brings research and flight teams together.','vidya8'],['Cloud line','Follow a civilian science flight above the clouds.','goods12'],['Orbit','An orbiting instrument can observe long-term changes on Earth.','goods14']]
};
const references={
 health:['OpenStax · Anatomy and physiology','https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction'],
 silicon:['ASML · Microchip fabrication','https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made'],
 space:['NASA Science','https://science.nasa.gov/'],heritage:['ASI · Conservation','https://asi.nic.in/pages/Conservation-%26-Preservation'],education:['Vedic Heritage Portal','https://vedicheritage.gov.in/introduction/']
};
function credit(r){
 let c=attribution[r[0]];return c?goOut(c[0],'Image credit & licence'):''
}
function focusPage(path){
 const [id,a,b,h]=path,f=fields[id],row=lookup(path),[uid,text,v,url,flow]=row;
 const group=below(path.slice(0,3)),idx=group.findIndex(t=>t[3]===h),neighbors=group.filter(q=>q[3]!==h);
 const guide=h==='Tunnels'&&id!=='earth'?[]:details[h]||[],special=h==='Dermis',r=special?['Cleveland Clinic · Dermis','https://my.clevelandclinic.org/health/articles/22357-dermis']:references[id];
 const attributionNote=id==='health'?'Educational illustration only. Structures and colours are simplified.':v.startsWith('archive/')?'Supplied design reference. Rights and claims are unverified.':v&&!attribution[uid]?'Rv5 concept illustration.':'';
 const getTheme=p=>p.length===4?fields[p[0]].cat:'';
 const hasPhoto=!!v;
 return breadcrumbs(path)+`<section class="focusPage ${id} ${special?'dermal':''}"><div class="focuscopy">${eyebrow(b+' · '+pad(idx+1)+' / '+pad(group.length))}<h1>${h}</h1><p>${esc(text)}</p><div class="buttons">${link('#panel-start',guide.length?'Explore the model':'Compare subjects','cta','down')}${link(route('contact','partner',...path),'Discuss this field','inline')}</div>${cross(path)}</div>
 <div class="stage"><div class="inspect" id="lens">${visual(row)}</div>${hasPhoto?`<label class="zoom">Inspect <input id="magnify" type="range" min="100" max="215" value="100" aria-label="View detail"><output id="power">1.0×</output></label>`:`<p class="fine">Concept map · ${esc(flow.replaceAll('|',' → '))}</p>`}</div></section>
 <div class="chooser"><div>${group.map((q,i)=>`<a href="${route('industries',...q)}" aria-current="${i===idx}">${q[3]}</a>`).join('')}</div></div>
 <details class="pair" ${!guide.length?'id="panel-start"':''}><summary>Compare ${h} with another subject ${icon('more')}</summary><div class="duet"><div>${viewOne(path,false)}</div><div><label>Compare with<select id="other">${neighbors.map(p=>`<option value="${lookup(p)[0]}">${p[3]}</option>`).join('')}</select></label><div id="otherView" aria-live="polite"></div></div></div></details>
 ${guide.length?`<section class="section split lesson" id="panel-start"><div id="slice"></div><div>${eyebrow('Guided view · '+h)}<h2>${special?'Inside the dermis':h==='Shafts'?'From surface to level':h==='Tunnels'?'Along the passage':h==='Brain'?'Three regions':h==='Bipedal walking'?'One step at a time':'A closer look'}</h2><div class="tabs">${guide.map(([n],i)=>`<button data-part="${i}">${n}</button>`).join('')}</div><p aria-live="polite" id="explain"></p><button class="inline" id="nextPart">Next view ${icon('arrow')}</button></div></section>`:''}
 ${['Leg joints','Bipedal walking'].includes(h)?legScene():''}
 ${flow&&v?`<section class="section split pathway"><div>${eyebrow('Concept map · '+h)}<h2>${esc(flow.split('|').join(' → '))}</h2>${flowNotes[uid]?`<p>${esc(flowNotes[uid])}</p>`:''}</div>${diagram(row)}</section>`:''}
 ${id==='earth'&&['Tunnels','Shafts','Underground mining'].includes(h)?mineLab(h):''}
 ${['Epidermis','Dermis','Hypodermis'].includes(h)?fieldStudy(f,path):''}
 ${h==='Time travel in fiction'?link('#/time','Visit the time machine','cta inset'):''}
 ${h==='Shoes'||h==='Jackets'||h==='Dresses'||h==='Backpacks'?wardrobe(h,v):''}
 ${h==='Rocket research'||h==='Launch vehicles'?orbitLab():''}
 ${h==='Data centres'?networkLab():''}
 ${relevant(path).length?galleryRow(relevant(path),h+' · Visual studies'):''}
 <section class="projectprompt"><div>${eyebrow('Project idea · '+b)}<h3>${f.ideas[b]}</h3></div>${link(route('careers',...path),'Explore career paths','inline')}</section>
 <section class="section sources">${eyebrow('Further reading')}<div class="buttons">${goOut(url,'Read about '+h)}${r?goOut(r[1],r[0]):''}${credit(row)}</div><p class="fine">${attributionNote}</p></section>
 <section class="section">${blockTitle(f.short,'Related subjects',link(route('industries',...path.slice(0,3)),'View specialty','inline'))}<div class="chaptergrid">${neighbors.map(chapterCard).join('')}</div></section>`
}
function viewOne(q,second){
 const r=lookup(q);
 return `<article>${second?'':`<h3>${q[3]}</h3>`}${visual(r,true)}<p>${esc(r[1])}</p>${second?link(route('industries',...q),'Open '+q[3],'inline'):credit(r)}</article>`
}
function mineLab(h){
 return `<section class="section split labdark"><div>${eyebrow('Mine cross-section')}<h2>Two directions underground</h2><p>Move the lift between levels. Follow the horizontal passage from each landing.</p><input type="range" min="0" max="2" step="1" value="${h==='Shafts'?1:0}" id="lift" aria-label="Mine level"><p id="level"></p></div><div class="cutaway"><b>Surface</b><span>Shaft</span><i></i><em>Upper tunnel</em><em>Lower tunnel</em></div></section>`
}
function orbitLab(){return `<section class="section split labdark"><div class="orbitScene"><div></div><b>Rv5 Vyom · Concept</b></div><div>${eyebrow('Clouds to orbit')}<h2>Above the weather.</h2><p>Scroll through a flight imagined for an Earth observation mission.</p><input type="range" min="0" max="100" id="ascent" value="0" aria-label="Flight progress"><p id="position"></p></div></section>`}
function legScene(){
 return `<section class="section split labdark"><div>${eyebrow('Motion study · Robot leg')}<h2>How a knee bends.</h2><p>With the thigh fixed, the lower leg turns around the knee joint. Drag the slider to follow the ankle along the arc.</p><label>Knee bend <output id="degrees"></output><input aria-label="Knee bend" id="knee" type="range" min="0" max="100" value="36"></label></div>
 <svg class="leg" viewBox="0 0 480 345" role="img" aria-label="Side view of a bent robot leg with a fixed hip and a moving ankle">
 <defs><linearGradient id="alloy"><stop stop-color="#5586c9"/><stop offset="0.4" stop-color="white"/><stop offset="1" stop-color="#5287ac"/></linearGradient></defs>
 <path d="M240 284 A136 136 0 0 1 106 124" fill="none" stroke="#6e9ed0" stroke-width="2" stroke-dasharray="3 6"/>
 <rect x="218" y="33" width="44" height="115" rx="15" fill="url(#alloy)"/>
 <g id="shin"><rect x="224" y="148" width="32" height="136" rx="12" fill="url(#alloy)"/><path d="M219 278 Q266 279 295 297 L295 306 H219Z" fill="#86badf"/><circle cx="240" cy="284" r="10" fill="#ffcc82"/></g>
 <g fill="#122843" stroke="#ffce82" stroke-width="5"><circle cx="240" cy="33" r="23"/><circle cx="240" cy="148" r="24"/></g>
 <g fill="white" font-size="19"><text x="320" y="40">Hip</text><text x="320" y="155">Knee</text><text x="30" y="284">Ankle</text></g>
 <path stroke="#ffce82" d="M267 33H306M267 148H306"/><line id="pointer" stroke="#ffce82" x1="90" y1="278"/></svg></section>`
}
function networkLab(){return `<section class="section split labdark"><div>${eyebrow('Cloud studio')}<h2>Trace a request</h2><p>Follow a learner opening a stored notebook through the network.</p><button id="sendpacket" class="cta">Run the simulation</button></div><div class="nodes">${['Device','Network','Server','Storage'].map((n,i)=>`<div><b>0${i+1}</b>${n}</div>`).join('')}</div></section>`}
function wardrobe(h,v){
 return `<section class="section split swatches"><div id="garment">${pic(v,h)}</div><div>${eyebrow('Colour studio · Product concept')}<h2>${h}</h2><p>Choose a finish to preview the palette.</p><div class="tabs">${['Original','Cool','Warm','Monochrome'].map((n,i)=>`<button data-tone="${i}" aria-pressed="${i===0}">${n}</button>`).join('')}</div></div></section>`
}
const levels=[
 ['Lower','Play, oral language, observation and number sense','Tell a story about a seed. Draw how it changes from one day to the next.','education1','education3','food0'],
 ['Middle','Mathematics, languages, arts and practical science','Build a sundial model and keep an illustrated record of a shadow over a day.','education5','education6','education7'],
 ['Higher','Subject pathways and independent project work','Compare a reading from an instrument with field notes and explain the difference.','education24','education25','education26'],
 ['Upper','University study, laboratory research and mentorship','Turn a research question into a small study and a portfolio of evidence.','education19','education21','education28'],
 ['Lifelong','Family archives, adult learning and peer teaching','Record a local memory with permission and prepare an accessible transcript.','education33','education34','education35']
];
function college(){return `<section class="learnHero"><div>${eyebrow('Proposed university · From early years to lifelong learning')}<h1>Rv5 Gnyana<br>Vishwavidhyalaya</h1><p>Learn through a teacher’s voice, an open book and a question you can test.</p><div class="buttons">${link('#/library','Vedic Eternal','cta white')+link('#panel-start','Learning stages','inline','down')}</div></div></section>
<section class="section" id="panel-start">${blockTitle('Learning pathways','Choose your stage',link('#/industries/education','Education directory','inline'))}<div class="tabs">${levels.map(([n],i)=>`<button data-stage="${i}">${n}</button>`).join('')}</div><div id="classroom"></div></section>
<section class="booksBanner split section">${pic('vidya0','A manuscript by lamplight')}<div>${eyebrow('From the Gurukul')}<h2>Vedic Eternal</h2><p>Explore four Vedas, the Muktika list, Puranic literature and the Itihasas. Follow a teacher, an astronomer or a traveller into the history of learning.</p>${link('#/library','Open the library')}</div></section>
<section class="section">${blockTitle('Discovery park','Across time and space')}<div class="chaptergrid">${['education38','education39','education40'].map(k=>chapterCard(byKey(k))).join('')}</div>${link('#/time','Enter the time machine','inline')}</section>
${galleryRow(['24','26','27','182','193','226','262','263'],'Teaching, texts and classrooms')}${invitation('Interested in a future course?','#/contact/learn','Enrolment enquiry')}`}
function stage(i){
 const [n,title,sample,...items]=levels[i];
 $('#classroom').innerHTML=`<div class="split studio">${pic(['archive/78','archive/24','archive/27','vidya15','study-education34'][i],n+' study',true)}<div>${eyebrow(n+' · Proposed pathway')}<h3>${title}</h3><p>${sample}</p><div class="buttons">${items.map(k=>toStudy(k)).join('')}</div>${link('#/contact/learn?class='+i,'Enrolment enquiry')}<p class="fine">Register interest by email. Admissions and qualifications are still in planning.</p></div></div>`;
 $$('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.stage===i))
}
const wiki=n=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(n.replaceAll(' ','_'));
const groupsBooks=[
 ['Vedas','Four collections preserve hymns, chants, ritual formulas and other compositions. Each has its own history of transmission.',['Rigveda','Yajurveda','Samaveda','Atharvaveda']],
 ['108 Upanishads','The Muktika Upanishad presents this list in a dialogue between Rama and Hanuman. Other traditions preserve additional works.',upan.map(([n])=>n+' Upanishad')],
 ['Mahapuranas','One traditional list of eighteen major Puranas. Names and groupings differ among traditions.',('Brahma Padma Vishnu Shiva Bhagavata Narada Markandeya Agni Bhavishya Brahma_Vaivarta Linga Varaha Skanda Vamana Kurma Matsya Garuda Brahmanda').split(' ').map(n=>n.replaceAll('_',' ')+' Purana')],
 ['Itihasa & poetry','Read the two Sanskrit epics alongside a dialogue from the Mahabharata and later retellings.',['Ramayana','Mahabharata','Bhagavad Gita','Harivamsa','Ramcharitmanas','Kamba Ramayanam','Raghuvamsha','Kumarasambhava']],
 ['Vedic study','From recitation and metre to grammar and astronomy. A teacher can help distinguish traditions and pronunciation.',['Samhita','Brahmana','Aranyaka','Shiksha','Vyakarana','Nirukta','Chandas','Kalpa (Vedanga)','Jyotisha','Mantra','Gayatri Mantra','Shri Rudram','Purusha Sukta','Nasadiya Sukta','Vedic chant']],
 ['Philosophy','Compare methods of reasoning, interpretations of self and knowledge, and different accounts of liberation.',['Samkhya','Yoga Sutras of Patanjali','Nyaya','Vaisheshika','Mimamsa','Vedanta','Advaita Vedanta','Vishishtadvaita','Dvaita Vedanta','Brahma Sutras']],
 ['Science & arts','Study the history of Indian mathematics, astronomy, theatre and language in the context of their texts.',['Aryabhatiya','Surya Siddhanta','Brahmasphutasiddhanta','Lilavati','Shulba Sutras','Ashtadhyayi','Natya Shastra','Arthashastra','Panchatantra','Tirukkural']],
 ['Buddhist traditions','Compare early discourses, monastic literature, narratives and Mahayana texts in different languages.',['Pali Canon','Dhammapada','Vinaya Pitaka','Sutta Pitaka','Abhidhamma Pitaka','Jataka tales','Lotus Sutra','Heart Sutra','Diamond Sutra','Buddhacharita']],
 ['Chinese classics','Read across philosophical dialogue, poetry, governance and historical narrative.',['Analects','Mencius (book)','Tao Te Ching','Zhuangzi (book)','I Ching','Classic of Poetry','Book of Documents','Records of the Grand Historian']],
 ['Travellers','These accounts reflect particular routes, languages, audiences and purposes. Compare translations with material evidence.',['Faxian','Xuanzang','Yijing (monk)','Al-Biruni','Ibn Battuta','Megasthenes']],
 ['More traditions','Explore a selection of Jain, Sikh, Jewish, Christian, Islamic and Zoroastrian texts with their own commentarial histories.',['Tattvartha Sutra','Acharanga Sutra','Guru Granth Sahib','Torah','New Testament','Quran','Avesta']]
];
const bookNotes={
 Rigveda:'Start with the form of a hymn. Notice how verses address a deity or frame a question about creation.',
 Yajurveda:'Look at the relationship between ritual formulas and ceremonial action. Compare the Krishna and Shukla traditions.',
 Samaveda:'Observe how verses become melodies in a tradition of chanting.',
 Atharvaveda:'Compare compositions concerning daily life, ritual and speculation about the world.',
 'Katha Upanishad':'Nachiketa questions Yama about death and the self. Look for the comparison between a person and a chariot.',
 'Chandogya Upanishad':'Follow the dialogue of Uddalaka and Shvetaketu. Notice how familiar objects become examples for abstract questions.',
 'Mandukya Upanishad':'The text connects Om with an inquiry into waking, dreaming, deep sleep and the fourth.',
 Ramayana:'Compare how two retellings describe exile, duty and return. Record who speaks and what the audience is asked to consider.',
 Mahabharata:'Begin with a decision faced by the Kuru family. Trace the consequences across more than one account of the conflict.',
 'Bhagavad Gita':'The dialogue between Arjuna and Krishna explores duty, action, devotion and knowledge.',
 Aryabhatiya:'Aryabhata’s work brings mathematical rules and astronomy together. One celebrated example explains apparent motion from the perspective of a moving observer.',
 Faxian:'A Record of Buddhist Kingdoms describes his journey in search of monastic texts, including observations about Buddhist communities.',
 Xuanzang:'The Great Tang Dynasty Record of the Western Regions describes geography, religious practices and centres of learning including Nalanda.',
 'Yijing (monk)':'His record of Buddhist practice in India and the Malay Archipelago discusses monastic routines, learning and travel by sea.',
 'Al-Biruni':'In his account of India, al-Biruni compares calendars, astronomy, religious ideas and social practices.',
 'Ibn Battuta':'The Rihla recounts travel across many regions, including his experiences at the Delhi court.',
 Megasthenes:'The Indica survives in fragments quoted by later authors. Separate their framing from what can be attributed to the original account.'
};
const scholars=[
 ['Adi Shankaracharya','Advaita Vedanta','His commentaries examine the relation of self and ultimate reality. Distinguish writings attributed to him from works whose authorship is debated.','vidya1','https://plato.stanford.edu/entries/shankara/'],
 ['Aryabhata','Mathematics & astronomy',bookNotes.Aryabhatiya,'vidya3','https://mathshistory.st-andrews.ac.uk/Biographies/Aryabhata_I/'],
 ['Xuanzang','Travel & translation',bookNotes.Xuanzang,'vidya4','https://www.bdkamerica.org/product/the-great-tang-dynasty-record-of-the-western-regions/'],
 ['Nalanda Mahavihara','A centre of learning','The remains in Bihar connect a network of monasteries and shrines with the accounts of scholars who studied there.','vidya2','https://whc.unesco.org/en/list/1502/']
];
function library(){
 return `<section class="learnHero library"><div>${eyebrow('Rv5 Gnyana Vishwavidhyalaya')}<h1>Vedic Eternal</h1><p>Begin with Sanatana Dharma. Follow the texts into commentaries, mathematics, Buddhist learning and journeys across Asia.</p>${link('#panel-start','Open the books','cta white','down')}</div></section>
 <section class="section people">${blockTitle('Teachers, scholars & travellers','Paths of knowledge',link('#/learn','All learning stages','inline'))}<div class="tabs">${scholars.map(([n],i)=>`<button data-scholar="${i}">${n}</button>`).join('')}</div><div id="scholar"></div></section>
 <section class="section stack" id="panel-start">${eyebrow('Sanatana Dharma · World traditions')}<h2>Reading room</h2><div class="filters"><label>Search all shelves<input id="findBook" type="search" placeholder="Try Katha, Puranas or Xuanzang"></label><label>Collection<select id="shelves">${groupsBooks.map(([n],i)=>`<option value="${i}">${n}</option>`).join('')}</select></label></div>
 <div class="bookroom"><div><p id="synopsis"></p><div id="booklist"></div></div><div id="volume"></div></div>
 <div class="buttons">${goOut('https://vedicheritage.gov.in/introduction/','Vedic Heritage Portal')+goOut('https://sanskritdocuments.org/doc_upanishhat/index.html','Sanskrit texts')+goOut('https://sanskritdocuments.org/doc_upanishhat/upanishad_list.html','Muktika list')+goOut('https://suttacentral.net/','Buddhist discourses')+goOut('https://ctext.org/','Chinese Text Project')}</div><p class="fine">A curated catalogue with reading links. Spellings and recensions vary. Scholar scenes are artistic interpretations.</p></section>
 ${galleryRow(['192','193','182','225','226','227','230','263','264','267','268'],'Teachers and manuscripts')}${invitation('Study with Rv5.','#/contact/learn?class=5','Enrolment enquiry')}`
}
function scholar(i){
 const [n,t,p,im,url]=scholars[i];
 $('#scholar').innerHTML=`<div class="split studio">${pic(im,'Illustrated historical scene',true)}<div>${eyebrow(t)}<h3>${n}</h3><p>${p}</p>${goOut(url,'Read the source')}</div></div>`;
 $$('[data-scholar]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.scholar===i))
}
const allBooks=groupsBooks.flatMap(([s,,arr],i)=>arr.map((n,j)=>({n,s,i,j})));
function chooseBook(i,j,scroll=false){
 const [name,desc,books]=groupsBooks[i],t=books[j],url=i===1?upan[j][1]:wiki(t);
 $$('[data-book]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.book===i+'-'+j));
 $('#volume').innerHTML=`<div class="openVolume"><div>${eyebrow(name)}<h3>${t}</h3><p>${bookNotes[t]||desc}</p>${goOut(url,'Read about this work')}</div><div><small>Study note · ${j+1} of ${books.length}</small><p>${i===1?'Compare the name and position of this Upanishad with the Muktika enumeration. Look for the Vedic tradition assigned to it.':i===2?'Identify the central narratives and compare the order of chapters across two editions.':i===9?'Trace a reported journey and compare one location with its archaeological record.':'Identify the speaker, the original language and the edition. What might change in translation?'}</p>${link('#/contact/learn?book='+i+'-'+j,'Study enquiry','inline')}</div></div>`;
 if(scroll&&innerWidth<900)$('#volume').scrollIntoView({block:'center'})
}
function arrangeBooks(){
 const q=norm($('#findBook').value).replace(/puranas/g,'purana'),i=+$('#shelves').value;
 const found=allBooks.filter(b=>q?match(b.n+' '+b.s,q):b.i===i);
 $('#synopsis').textContent=found.length+' entries · '+(q?'All shelves':groupsBooks[i][1]);
 $('#booklist').innerHTML=found.map(b=>`<button data-book="${b.i}-${b.j}"><small>${pad(b.j+1)}</small>${b.n}</button>`).join('');
 if(found.length)chooseBook(found[0].i,found[0].j);else $('#volume').innerHTML='<p>Try a different spelling or choose another shelf.</p>'
}
const places=[
 ['Thanjavur','The Brihadisvara Temple at Thanjavur was built under Rajaraja I in the early eleventh century.','The Great Living Chola Temples retain active worship alongside conservation work.','Pair inscriptions with a Tamil audio guide, reviewed by local custodians.','250','vidya7'],
 ['Konark','The thirteenth-century Sun Temple was conceived as a monumental chariot with sculpted stone wheels.','The surviving architecture and carved surfaces record both craft and weathering.','Compare dated photographs of individual carvings without reconstructing missing detail as fact.','246','archive/235'],
 ['Hampi','The capital of Vijayanagara grew around sacred sites, markets and water structures.','Temple complexes and the remains of the royal centre share a living landscape with local communities.','Make a walking map with community-approved oral histories and accessible routes.','241','study-hampi'],
 ['Nalanda','The monastic centre in Bihar brought together teaching, debate, worship and study.','Excavated monasteries, shrines and works of art preserve evidence of successive periods.','Place travellers’ accounts beside an annotated map of the archaeological site.','1502','vidya2']
];
function past(time=false){
 return `<section class="learnHero history ${time?'future':''}"><div>${eyebrow(time?'Science park · Fictional experience':'Living heritage · Research proposals')}<h1>${time?'Rv5 Time Machine':'Temples through time'}</h1><p>${time?'Move between a reconstruction, a present observation and an imagined future. A virtual exhibit for the proposed science park.':'Architecture, community memory and the work of preservation. The proposals here are independent Rv5 concepts.'}</p>${link('#panel-start','Explore the timeline','cta white','down')}</div></section>
 <section class="section" id="panel-start"><div class="tabs">${places.map(([n],i)=>`<button data-place="${i}">${n}</button>`).join('')}</div><div id="timeline"></div></section>
 ${galleryRow(['v11','170','171','198','211','214','218','233','234','235','237','238','239','240','261','269','270'],'Places and sacred architecture')}${invitation('Preserve a local story.','#/project/martanda','Martanda Bhairava')}`
}
function place(i,j=0){
 const [n,then,now,plan,code,img]=places[i],what=['Historical record','Present day','Proposed Rv5 project'];
 $$('[data-place]').forEach(b=>b.setAttribute('aria-pressed',i===+b.dataset.place));
 $('#timeline').innerHTML=`<div class="split studio timecard epoch${j}"><div>${pic(img,'Thematic art for '+n,true)}<small>Illustrative scene · Explore the documented site below</small></div><div>${eyebrow(what[j])}<h2>${n}</h2><p>${[then,now,plan][j]}</p><div class="tabs">${['Past','Today','Future'].map((t,s)=>`<button data-era="${i}-${s}" aria-pressed="${s===j}">${t}</button>`).join('')}</div>${goOut('https://whc.unesco.org/en/list/'+code+'/','UNESCO site record')}</div></div>`
}
const jobsByField={
 robotics:'Robotic hand designer|Gait researcher|Perception scientist|Automation technician|Motion systems engineer|Navigation researcher|Simulation developer',
 health:'Neuroanatomist|Dermatologist|Cardiac physiologist|Audiologist|Gastroenterologist|Physiotherapist|Paediatrician|Rehabilitation coordinator|Genetic counsellor|Clinical informatics specialist',
 space:'Observatory operator|Planetary scientist|Satellite data analyst|Mission data archivist|Spaceport programme planner|Space habitat designer',
 silicon:'Circuit designer|Processor architect|Lithography specialist|Packaging technician|Device designer|Embedded systems developer',
 mobility:'Vehicle technician|Workshop advisor|Vehicle trimmer|Rail operations planner|Charging network analyst|Airport services coordinator|Marine operations officer|Metro station manager|Space logistics planner|Warehouse supervisor',
 education:'Early years educator|School teacher|Vedic studies lecturer|Education historian|Professor|Laboratory coordinator|Placement adviser|Librarian|Science museum curator',
 cloud:'Compute engineer|Database administrator|Solutions architect|Service designer|Privacy analyst|Cloud operations specialist|Data platform developer',
 ai:'Conversation designer|Computational linguist|Data scientist|ERP consultant|UX researcher|Quantum computing researcher|Network planner',
 earth:'Economic geologist|Mineralogist|Mine restoration specialist|Geotechnical surveyor|Glaciologist|Permafrost researcher|Petrologist|GIS cartographer',
 water:'Marine ecologist|Oceanographer|Submersible pilot|Marine station coordinator|Hydrologist|Water treatment specialist',
 air:'Meteorologist|Observation technician|Air quality analyst|Ventilation designer|Climate modeller',
 environment:'Forester|Wildlife biologist|Wetland ecologist|Park ranger|Recycling coordinator',
 industry:'Precision machinist|Mechanical drafter|Production technician|Quality inspector|Metallurgist|Materials test specialist',
 energy:'Solar designer|Refinery planner|Gas network analyst|Grid planner|Energy auditor',
 architecture:'Architectural modeller|Interior designer|Bridge designer|BIM coordinator|Facilities manager',
 food:'Agronomist|Farm robotics operator|Food technologist|Community nutrition educator|Veterinarian',
 finance:'Branch service specialist|Market data analyst|Accountant|Trade coordinator|Financial literacy educator',
 consumer:'Wearable designer|Garment technologist|Leather craft specialist|Jewellery designer|Furniture designer',
 travel:'Tour guide|Travel coordinator|Hotel manager|Sports coach|Venue manager',
 heritage:'Art historian|Sanskrit scholar|Conservation architect|Epigraphist|Translator|Performing arts curator',
 media:'Illustrator|Cinematographer|Sound designer|Exhibit designer|Publishing editor',
 society:'Legal researcher|Social worker|Community facilitator|Humanitarian programme officer|Veteran education adviser'
};
const extraJobs={'Neurology':'Neurologist','Cardiology':'Cardiologist','Dermatology':'Dermatologist','Oncology':'Oncologist','Neurosurgery':'Neurosurgeon','Dentistry':'Dentist','Teeth':'Dental hygienist','Eyes':'Ophthalmologist','Kidneys':'Nephrologist','Lungs':'Pulmonologist','Heart':'Cardiologist','Blood cells':'Haematologist','Brain':'Neuroscientist','Foot placement':'Locomotion engineer','Shafts':'Mine surveyor','Tunnels':'Tunnel geologist','Shoes':'Footwear designer','Vedas':'Vedic teacher','Upanishads':'Vedanta researcher','Data centres':'Data centre technician','Trains':'Train operator','Aircraft':'Aviation specialist','Animals':'Animal carer','Rehabilitation':'Occupational therapist','Mobile phones':'Mobile hardware designer','Laptops':'Computer hardware designer','Medical education':'Medical lecturer','Imaging':'Radiographer','Artificial intelligence':'Machine learning engineer'};
const jobs=[],stages=['Exploration','Early career','Experienced','Leadership'],stepCopy=['Observe a practitioner and build a learning plan.','Develop supervised work samples and document decisions.','Own a project, explain trade-offs and review outcomes.','Set priorities, mentor a team and evaluate programme results.'];
for(let f of all){
 let ii=0;
 for(const [a,g] of Object.entries(f.groups))for(const [b,ts] of Object.entries(g)){
  jobs.push([jobsByField[f.id].split('|')[ii++],f.id,a,b]);
  for(const t of ts)if(extraJobs[t])jobs.push([extraJobs[t],f.id,a,b,t])
 }
 for(const title of f.roles)if(!jobs.some(q=>q[0]===title&&q[1]===f.id))jobs.push([title,f.id])
}
function career(path){
 if(path.length&&!validPath(path))path=[];
 return `<section class="careerHero"><div>${eyebrow('Careers · Worldwide interests')}<h1>Find your field.</h1><p>Explore career paths across 22 industries. These examples describe possible work at Rv5. There are no confirmed vacancies.</p></div></section>
 <section class="section jobs"><aside><h3>Explore pathways</h3><label>Role or skill<input id="jobSearch" type="search" placeholder="Doctor, design, cloud…"></label><div id="cascade" data-initial="${esc(JSON.stringify(path))}"></div>${selectBlock('seniority','Experience',['All levels',...stages],'All levels')+selectBlock('location','Preferred region',['Worldwide','India','Asia Pacific','Europe','Africa','Middle East','North America','Latin America','Oceania','Remote'],'Worldwide')}<button id="clearCareer" class="inline">Clear filters</button></aside><div><div class="jobcount"><h3 id="jobcount" role="status"></h3><button class="inline" id="savedOnly" aria-pressed="false">Saved paths</button></div><div id="resultsList"></div></div></section>`
}
let favourites=[];try{favourites=JSON.parse(localStorage.getItem('rv5-paths')||'[]')}catch{}
function careerEvents(){
 let path=JSON.parse($('#cascade').dataset.initial),page=0,only=false;
 const control=k=>$('[name="'+k+'"]'),results=$('#resultsList');
 function filters(){
 const [id,a,b,t]=path,g=fields[id]?.groups;
 $('#cascade').innerHTML=selectBlock('industry','Industry',[['','All industries'],...all.map(f=>[f.id,f.name])],id)+(id?selectBlock('area','Discipline',[['','All disciplines'],...Object.keys(g)],a):'')+(a?selectBlock('specialty','Specialty',[['','All specialties'],...Object.keys(g[a])],b):'')+(b?selectBlock('subject','Subject',[['','All subjects'],...g[a][b]],t):'');
 $$('select',$('#cascade')).forEach((el,i)=>el.onchange=()=>{path=path.slice(0,i);if(el.value)path.push(el.value);history.replaceState(null,'',route('careers',...path));current=['careers',...path];filters();show()})
 }
 function show(extend=false){
 if(!extend)page=0;
 const q=norm($('#jobSearch').value).replace(/\bdoctor\b/,'health'),level=stages.indexOf(control('seniority').value),region=control('location').value;
 let indices=jobs.map((row,i)=>i).filter(i=>{
 const [name,...p]=jobs[i],f=fields[p[0]];
 return (!only||favourites.includes(i))&&sameStart(p,path.slice(0,p.length))&&match([name,f.name,...p,...(p[2]?f.groups[p[1]][p[2]]:[])].join(' '),q)
 });
 if(path.length>1)indices.sort((i,j)=>jobs[j].length-jobs[i].length);
 $('#jobcount').textContent=indices.length+' career paths';
 results.innerHTML=indices.slice(0,(page+1)*12).map(i=>{
 const [n,...p]=jobs[i],f=fields[p[0]],target=p.length<path.length?path:p,scope=names(target).join(' › '),brief=target[2]?f.ideas[target[2]]:f.task;
 const query=new URLSearchParams({job:i,level:control('seniority').value,region});
 return `<article class="job"><small>${f.short} · ${target.at(-1)===f.id?'Cross-disciplinary':target.at(-1)}</small><button class="save" data-save="${i}" aria-pressed="${favourites.includes(i)}">${favourites.includes(i)?'★ Saved':'☆ Save'}</button><details><summary>${n} ${icon('more')}</summary><p>${scope}</p><h4>Sample assignment</h4><p>${brief}</p>${(level<0?stages:[stages[level]]).map(u=>`<p><strong>${u}</strong> · ${stepCopy[stages.indexOf(u)]}</p>`).join('')}<p class="fine">Location preference · ${region}. Training and professional registration depend on the role and country.</p><div class="buttons">${link(route('contact','careers',...target)+'?'+query,'Express interest')+link(route('industries',...target),'Explore the field','inline')}</div></details></article>`
 }).join('')||'<p>No matching paths. Clear your filters or search another discipline.</p>';
 if(indices.length>(page+1)*12)results.insertAdjacentHTML('beforeend','<button class="cta" id="loadPaths">Show more paths</button>');
 if($('#loadPaths'))$('#loadPaths').onclick=()=>{page++;show(true)};
 $$('[data-save]').forEach(b=>b.onclick=()=>{const i=+b.dataset.save;favourites=favourites.includes(i)?favourites.filter(v=>v!==i):[...favourites,i];try{localStorage.setItem('rv5-paths',JSON.stringify(favourites))}catch{}if(only)show();else {b.setAttribute('aria-pressed',favourites.includes(i));b.textContent=favourites.includes(i)?'★ Saved':'☆ Save'}})
 }
 $('#jobSearch').oninput=()=>show();control('seniority').onchange=control('location').onchange=()=>show();
 $('#savedOnly').onclick=e=>{only=!only;e.currentTarget.setAttribute('aria-pressed',only);show()};
 $('#clearCareer').onclick=()=>{only=false;$('#savedOnly').setAttribute('aria-pressed',false);$('#jobSearch').value='';control('seniority').selectedIndex=control('location').selectedIndex=0;path=[];history.replaceState(null,'','#/careers');current=['careers'];filters();show()};
 filters();show()
}
function activate(){
 const query=new URLSearchParams(location.hash.split('?')[1]||'');
 if($('#cascade'))careerEvents();
 if($('#archiveKind')){
 const update=()=>{
 const q=norm($('#archiveQ').value),type=$('#archiveKind').value;let count=0;
 for(const el of $$('.shelf .thumb')){let id=el.dataset.asset;el.hidden=!(match(labels[id]+' '+id,q)&&(!type||type===(id.startsWith('v')?'video':'image')));if(!el.hidden)count++}
 $('#found').textContent=count+' references'
 };
 $('#archiveQ').oninput=$('#archiveKind').onchange=update;$('#archiveCategory').onchange=e=>location.hash=route('gallery',e.target.value);update()
 }
 if($('#district'))district(0);if($('#classroom'))stage(0);
 if($('#timeline'))place(0);
 if($('#scholar')){
 scholar(0);const shelf=$('#shelves'),q=$('#findBook');shelf.onchange=()=>{q.value='';arrangeBooks()};q.oninput=arrangeBooks;
 const dest=(query.get('book')||'').split('-').map(Number);
 if(dest.length===2&&groupsBooks[dest[0]]?.[2]?.[dest[1]]){shelf.value=dest[0];arrangeBooks();chooseBook(...dest);requestAnimationFrame(()=>$('#panel-start')?.scrollIntoView())}else arrangeBooks()
 }
 if($('#other')){
 const sel=$('#other'),pair=$('.pair'),change=()=>{$('#otherView').innerHTML=viewOne(byKey(sel.value),true)};
 sel.onchange=change;
 pair.ontoggle=()=>{if(pair.open&&!$('#otherView').firstChild)change()};
 if(pair.id)$('.focuscopy .cta').addEventListener('click',()=>pair.open=true);
 }
 if($('#magnify')){
 const l=$('#lens'),img=$('img',l),z=$('#magnify');
 z.oninput=()=>{img.style.transform='scale('+z.value/100+')';$('#power').textContent=(z.value/100).toFixed(1)+'×'};
 l.onpointermove=e=>{const x=l.getBoundingClientRect();img.style.transformOrigin=(e.clientX-x.x)/x.width*100+'% '+(e.clientY-x.y)/x.height*100+'%'};
 }
 if($('#slice')){
 let active=0;const info=details[current.at(-1)];
 const part=i=>{active=i;const [n,p,v]=info[i];$('#slice').innerHTML=pic(v,n,true);$('#explain').textContent=p;$$('[data-part]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.part===i))};
 $$('[data-part]').forEach(b=>b.onclick=()=>part(+b.dataset.part));$('#nextPart').onclick=()=>part((active+1)%info.length);part(0)
 }
 if($('#knee')){
 const knee=$('#knee'),move=()=>{const a=+knee.value,r=a*Math.PI/180;$('#degrees').textContent=a+'°';$('#shin').setAttribute('transform','rotate('+a+' 240 148)');$('#pointer').setAttribute('x2',240-136*Math.sin(r));$('#pointer').setAttribute('y2',148+136*Math.cos(r))};
 knee.oninput=move;move()
 }
 if($('#lift')){
 const draw=()=>{let n=+$('#lift').value;$('.cutaway i').style.top=[6,42,79][n]+'%';$('#level').textContent=['Surface entrance','Upper level · First tunnel','Lower level · Second tunnel'][n]};
 $('#lift').oninput=draw;draw()
 }
 if($('#ascent')){
 const update=()=>{const v=+$('#ascent').value;$('.orbitScene').style.setProperty('--rise',v/100);$('#position').textContent=v<30?'Across the cloud layer':v<75?'A darker sky':'Earth from orbit'};
 $('#ascent').oninput=update;update()
 }
 if($('#sendpacket'))$('#sendpacket').onclick=()=>{const r=$('.nodes');r.classList.remove('running');void r.offsetWidth;r.classList.add('running')};
 if($('#brief')){
 const c=$('#brief').elements.interest,k=current[1];
 if(k==='careers'&&query.has('job')&&jobs[query.get('job')]?.[0])c.value+=[jobs[query.get('job')][0],query.get('level'),query.get('region')].map(t=>' · '+t).join('');
 if(k==='learn'){
 let [i,j]=(query.get('book')||'').split('-').map(Number);c.value='Rv5 Gnyana Vishwavidhyalaya · '+(groupsBooks[i]?.[2]?.[j]||levels[query.get('class')]?.[0]||(query.get('class')==='5'?'Vedic Eternal':'General study enquiry'))
 }
 }
 if(reduced)$$('svg animateMotion').forEach(x=>x.remove())
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.asset)light(d.asset);
 if(d.district)district(+d.district);
 if(d.stage)stage(+d.stage);
 if(d.scholar)scholar(+d.scholar);
 if(d.place)place(+d.place);
 if(d.era)place(...d.era.split('-').map(Number));
 if(d.book)chooseBook(...d.book.split('-').map(Number),true);
 if(d.tone){$('#garment img').style.filter=['none','hue-rotate(200deg)','sepia(.65)','grayscale(1)'][+d.tone];$$('[data-tone]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
})

render();if(!current.length)intro(false);
