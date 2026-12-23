// Paste each repository URL between the corresponding quotes.
const repositories = [
  "", // SOC Analyst Home Lab
  "", // Secure Multi-Site Enterprise Network
  "", // Enterprise Hybrid Cloud Security
  "", // LLM Cloud Deployment
  ""  // Commerce Bank Budget App
];
document.querySelectorAll(".repo").forEach((link, index) => {
  const url = repositories[index].trim();
  if (url.startsWith("https://github.com/")) {
    link.href = url;
    link.removeAttribute("aria-disabled");
    link.textContent = "GitHub ↗";
  } else {
    link.title = "Repository link pending";
  }
});

// A tilted network sphere. The routes play once and replay on pointer entry.
const globe = document.querySelector("canvas");
const ctx = globe.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const base = document.createElement("canvas");
base.width = base.height = 900;
const ink = base.getContext("2d");
function dot(c,x,y,r,color) {
  c.fillStyle=color;
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  c.fill();
}
for(let i=0;i<76;i++){
  const lat=(i/75-.5)*Math.PI, count=Math.max(1,Math.round(150*Math.cos(lat)));
  for(let j=0;j<count;j++){
    const lon=j/count*2*Math.PI;
    const x=Math.cos(lat)*Math.sin(lon),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(lon);
    dot(ink,450+365*x,450+365*(y*.92-z*.392),3.2+1.65*(z*.92+y*.392),"#d1ff00");
  }
}

// Keep the route canvas and project targets stationary above the rotating texture.
base.className="planet-surface";
base.setAttribute("aria-hidden","true");
globe.after(base);

const routes = [
 [144,350,275,18,637,178],
 [637,178,853,390,710,605],
 [710,605,450,658,243,700],
 [243,700,160,363,458,408],
 [458,408,295,527,144,350]
];
const sphere = globe.parentElement;
const caption = document.querySelector("figcaption");
const promptText = caption.textContent;
const projects = [...document.querySelectorAll("article")];
let selected=-1, frame, progress=1;
function draw(t){
  ctx.clearRect(0,0,900,900);

  routes.forEach(([x,y,a,b,u,v],i)=>{
    const active=i===selected;
    const p=selected<0 ? Math.min(1,Math.max(0,t*2.4-i*.35)) : active?t:1;
    const s=1-p, px=s*s*x+2*s*p*a+p*p*u, py=s*s*y+2*s*p*b+p*p*v;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(s*x+p*a,s*y+p*b,px,py);
    ctx.lineWidth=active?6:3;
    ctx.strokeStyle=active?"white":selected<0?"#eaff85":"#d1ff0050";
    ctx.stroke();
    if(p>0&&p<1)dot(ctx,px,py,9,"white");
  });
}
function play(index){
  cancelAnimationFrame(frame);
  selected=index;
  caption.textContent=index<0?promptText:projects[index].querySelector("h3").textContent;
  const start=performance.now();
  function tick(now){
    progress=motion.matches || document.documentElement.classList.contains("still")?1:Math.max(0,Math.min(1,(now-start)/(index<0?2600:700)));
    draw(progress);
    if(progress<1)frame=requestAnimationFrame(tick);
  }
  tick(start);
}
function reset(){
  cancelAnimationFrame(frame);
  selected=-1;
  caption.textContent=promptText;
  draw(1);
}
routes.forEach(([x,y],i)=>{
  const link=document.createElement("a");
  link.href="#"+projects[i].id;
  link.className="node";
  link.style.left=x/9+"%";
  link.style.top=y/9+"%";
  link.textContent="0"+(i+1);
  const name=projects[i].querySelector("h3").textContent;
  link.setAttribute("aria-label","View "+name);
  link.setAttribute("data-project",name);
  link.setAttribute("data-side",x<350?"left":x>550?"right":"center");
  link.onpointerenter=link.onfocus=()=>{if(selected!==i)play(i)};
  link.onpointerleave=()=>{if(document.activeElement!==link)reset()};
  link.onblur=reset;
  sphere.append(link);
});
play(-1);
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add("arrive");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll("article,.row,h2").forEach(el=>observer.observe(el));
}


const svgNS="http://www.w3.org/2000/svg";
const overlay=document.createElementNS(svgNS,"svg");
overlay.setAttribute("viewBox","0 0 900 900");
overlay.setAttribute("aria-hidden","true");
overlay.classList.add("packets");
routes.forEach(([x,y,a,b,u,v],i)=>{
  const line=document.createElementNS(svgNS,"path");
  line.setAttribute("d","M"+x+" "+y+" Q"+a+" "+b+" "+u+" "+v);
  line.setAttribute("pathLength","100");
  line.style.animationDelay=(2.6+i*1.45)+"s";
  overlay.append(line);
});
globe.after(overlay);
const control=document.createElement("button");
control.className="motion";
document.querySelector("header").append(control);
function setMotion(stopped){
  document.documentElement.classList.toggle("still",stopped);
  control.textContent=stopped?"▶":"Ⅱ";
  control.setAttribute("aria-label",stopped?"Resume page motion":"Pause page motion");
  control.title=control.getAttribute("aria-label");
  if(stopped)reset();
}
control.onclick=()=>{setMotion(!document.documentElement.classList.contains("still"));syncBanner()};
function preference(){
  control.hidden=motion.matches;
  setMotion(motion.matches);
}
motion.addEventListener("change",preference);
preference();
const band = document.querySelector(".band");
const toggle = band.querySelector("button");
function syncBanner(){
  toggle.hidden = motion.matches || document.documentElement.classList.contains("still");
  band.classList.toggle("ready", !motion.matches);
}
toggle.addEventListener("click", () => {
  const paused = band.classList.toggle("paused");
  toggle.textContent = paused ? "▶" : "Ⅱ";
  toggle.setAttribute("aria-label", (paused ? "Play" : "Pause") + " skills banner");
});
motion.addEventListener("change",syncBanner);
syncBanner();


// Projects run from their own site or from a folder in previews/ (see previews/README.md).
// null keeps the diagram. The wheel shows still.webp until that project's card is in front.
const previews=[
 {src:'previews/soc/index.html',note:'The project site, running live. Its alerts are simulated.'},
 {src:'https://multisite-network-iait.vercel.app/',still:'previews/network/still.webp',note:'The project site, running live. Its results are saved output from the lab.'},
 {src:'previews/hybrid/index.html',note:'The project site, running live.'},
 null, // LLM Cloud Deployment keeps its diagram for now
 {src:'previews/budget/index.html#/spending-breakdown',note:'The app\u2019s own interface with sample data. Sign in and AI chat are turned off here.'}
];
const one=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const make=(tag,cls,text)=>{
  const el=document.createElement(tag);
  el.className=cls;
  if(text)el.textContent=text;
  return el;
};

// Illustrations use sample data, independent of the live previews.
const sketches=[
 ['Event monitoring','Log collection','Login attempts','Port scans'],
 ['Site connectivity','Local VLANs','Routing','VPN tunnel'],
 ['Hybrid identity','On-premises users','Group policy','Cloud access'],
 ['Model serving','Input','Model layers','Output'],
 ['Budget overview','Transactions','Categories','Monthly view']
];
function diagram(i,step=-1){
  const path=(d,cls='wire')=>'<path class="'+cls+'" d="'+d+'"/>';
  const line=(x,y,u,v,cls)=>path('M'+x+' '+y+'L'+u+' '+v,cls);
  const dot=(x,y,r=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
  const group=(k,s)=>'<g class="'+(step<0 || step===k?'lit':'dim')+'" style="--delay:'+k*.45+'s">'+s+'</g>';
  const box=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6"/>';
  let art='';
  if(i===0){
    [0,1,2].forEach(k=>{
      const y=46+k*55;
      let trace='M122 '+y;
      for(let n=1;n<=40;n++){
        const spike=(n+4*k)%13===0? -19 : (n+4*k)%13===1?12:3*Math.sin(n*4+k);
        trace+=' L'+(122+n*6)+' '+(y+spike);
      }
      art+=group(k,label(58,y+4,['LOGS','AUTH','PORTS'][k])+path(trace,'signal')+path(trace,'spark'));
    });
  }else if(i===1){
    for(const x of [74,326]){
      art+=group(0,[x-39,x,x+39].map(u=>line(u,144,x,96)+box(u-10,141,20,15)).join('')+label(x,181,x===74?'SITE A':'SITE B'));
      art+=group(1,box(x-27,76,54,34)+line(x-15,93,x+15,93,'signal')+dot(x,58,5)+line(x,63,x,76));
    }
    art+=group(2,box(124,78,152,30)+line(101,93,299,93,'signal')+line(101,93,299,93,'spark')+label(200,61,'VPN'));
  }else if(i===2){
    art+=group(0,[60,93,126].map(y=>box(27,y,75,25)+dot(41,y+12,3)+line(56,y+12,89,y+12)).join('')+label(65,178,'LOCAL'));
    art+=group(2,path('M298 133a22 22 0 0 1-1-44 32 32 0 0 1 62 8 18 18 0 0 1-2 36Z','signal')+label(327,178,'CLOUD'));
    art+=group(1,line(102,104,162,104,'spark')+line(238,104,275,104,'spark')+path('M200 47L239 62V99Q239 131 200 153Q161 131 161 99V62Z','signal')+path('M182 97l13 13 24-29','signal')+label(200,178,'POLICY'));
  }else if(i===3){
    const layers=[3,5,6,5,2].map((count,j)=>Array.from({length:count},(_,k)=>[42+79*j,104+29*(k-(count-1)/2)]));
    layers.slice(1).forEach((layer,j)=>layer.forEach(([x,y],k)=>layers[j].forEach(([u,v],l)=>{
      art+=line(u,v,x,y,k===j%2 && l===(j+1)%2?'spark':'wire');
    })));
    layers.forEach((layer,j)=>art+=group(j===0?0:j===4?2:1,layer.map(([x,y])=>dot(x,y,7)).join('')));
  }else{
    art=group(0,[52,85,118,151].map((y,k)=>dot(29,y,4)+line(43,y,112-k%2*21,y,'signal')).join(''));
    art+=group(1,'<circle class="ring" cx="184" cy="103" r="42" pathLength="100"/>'+label(184,108,'SPLIT'));
    art+=group(2,[45,79,62,111,92].map((v,k)=>'<rect class="bar" style="--j:'+k+'" x="'+(255+23*k)+'" width="15" height="'+v+'" y="'+(158-v)+'" rx="3"/>').join('')+line(250,164,370,164));
  }
  return '<svg aria-hidden="true" viewBox="0 0 400 210">'+art+'</svg>';
}
const viewer=make('dialog','viewer');
document.body.append(viewer);
viewer.addEventListener('click',e=>{
  const r=viewer.getBoundingClientRect();
  if(e.target===viewer && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))viewer.close();
});
const openLabel=i=>previews[i]?'Open live preview ↗':'Explore diagram ↗';
function projectFrame(i){
  const frame=make('iframe','');
  frame.src=previews[i].src;
  frame.title=one('h3',projects[i]).textContent+' live preview';
  return frame;
}
function showProject(i){
  const heading=one('h3',projects[i]).textContent;
  const close=make('button','dismiss','Close ×');
  close.onclick=()=>closeDetail();
  const title=make('h2','',heading);
  title.id='preview-title';
  viewer.setAttribute('aria-labelledby',title.id);
  const scene=make('div','scene');
  const options=make('div','options');
  const note=make('p','note');
  const preview=previews[i];
  const choices=[...sketches[i]];
  if(preview)choices.unshift('Live project');
  const frame=preview&&projectFrame(i);
  frame?.addEventListener('load',()=>{
    const page=frame.contentDocument;
    if(!page)return;
    // GitHub and other sites refuse to open inside a frame.
    page.addEventListener('click',e=>{
      const a=e.target.closest?.('a[href]');
      if(a&&/^https?:/.test(a.href)&&a.origin!==location.origin){a.target='_blank';a.rel='noopener'}
    },true);
    page.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!e.defaultPrevented&&!page.querySelector('dialog[open]'))closeDetail();
    });
  });
  function select(index){
    const live=preview&&index===0;
    if(live)scene.replaceChildren(frame);
    else scene.innerHTML=diagram(i,index-(preview?2:1));
    note.textContent=live?preview.note:'Concept illustration · Select a label to highlight it.';
    all('button',options).forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
  }
  choices.forEach((name,j)=>{
    const b=make('button','',name);
    b.onclick=()=>select(j);
    options.append(b);
  });
  if(preview){
    const full=make('a','full','Open full page ↗');
    full.href=preview.src;
    full.target='_blank';
    options.append(full);
  }
  viewer.replaceChildren(close,title,scene,options,note,make('p','',one('p',projects[i]).textContent));
  select(0);
  viewer.showModal();
  if(viewer.animate) expandDetail(i);
}
projects.forEach((card,i)=>{
  const launch=make('button','preview');
  const scene=make('div','scene');
  scene.innerHTML=diagram(i);
  const hint=make('span','hint',openLabel(i));
  launch.append(scene,hint);
  launch.setAttribute('aria-label',(previews[i]?'Open live preview of ':'Explore ')+one('h3',card).textContent);
  one('h3',card).after(launch);
  launch.onclick=()=>showProject(i);
  if(!previews[i])return;
  const still=new Image();
  still.alt='';
  still.onload=()=>scene.replaceChildren(still);
  still.src=previews[i].still||previews[i].src.replace(/index\.html.*/,'still.webp');
});

// Run the front project inside its card. Hidden frames stop animating.
const frameWidth=1360;
const liveFrames=[];
let liveIndex=-1,liveTimer,tourFrame=0;
function fitFrame(i){
  const scene=one('.preview .scene',projects[i]);
  const scale=scene.clientWidth/frameWidth;
  if(!scale||!liveFrames[i])return;
  liveFrames[i].style.transform='scale('+scale+')';
}
function runLive(i){
  if(i===liveIndex)return;
  stopTour();
  liveFrames[liveIndex]?.classList.remove('on');
  liveIndex=i;
  clearTimeout(liveTimer);
  if(!previews[i])return;
  // Skip cards that only pass by during a fast turn.
  liveTimer=setTimeout(()=>{
    if(!liveFrames[i]){
      const frame=liveFrames[i]=projectFrame(i);
      frame.className='live';
      // Windows browsers would draw a scrollbar inside the page.
      frame.setAttribute('scrolling','no');
      frame.inert=true;
      frame.tabIndex=-1;
      frame.setAttribute('aria-hidden','true');
      // Give scripts a moment to draw before covering the still.
      frame.addEventListener('load',()=>setTimeout(()=>frame.classList.add('ready'),500));
      one('.preview',projects[i]).append(frame);
    }
    liveFrames[i].classList.add('on');
    fitFrame(i);
  },220);
}
// Resting the pointer on the wheel scrolls slowly through the front project.
// Browsers block this for projects hosted on another address.
function startTour(){
  stopTour();
  let last=performance.now()+600,top=0;
  const step=now=>{
    const page=liveFrames[liveIndex]?.contentWindow;
    if(now>last){
      top+=(now-last)*.12;
      last=now;
      try{page?.scrollTo({top,behavior:'instant'})}catch{return}
    }
    tourFrame=requestAnimationFrame(step);
  };
  tourFrame=requestAnimationFrame(step);
}
function stopTour(){
  if(!tourFrame)return;
  cancelAnimationFrame(tourFrame);
  tourFrame=0;
  try{liveFrames[liveIndex]?.contentWindow?.scrollTo({top:0,behavior:'instant'})}catch{}
}
const fitFrames=()=>liveFrames.forEach((_,i)=>fitFrame(i));
if(window.ResizeObserver)new ResizeObserver(fitFrames).observe(one('#projects .cards'));
else window.addEventListener('resize',fitFrames);


// Accelerate only the decorative layers. The five links never move.
const boost=make('button','boost','Hold to spin');
caption.after(boost);
let held=false, rate=1, lastTime=0, ramp=0;
const paused=()=>motion.matches||document.documentElement.classList.contains('still');
function spin(now){
  const delta=Math.min(60,now-lastTime);
  lastTime=now;
  const target=held&&!paused()?9:1;
  rate+=(target-rate)*(1-Math.exp(-delta/280));
  if(Math.abs(rate-target)<.02)rate=target;
  for(const layer of [base,...overlay.children]){
    for(const effect of layer.getAnimations())effect.updatePlaybackRate(rate);
  }
  ramp=rate===target?0:requestAnimationFrame(spin);
}
function hold(value){
  held=value&&!paused();
  sphere.classList.toggle('boosting',held);
  if(!ramp){lastTime=performance.now();ramp=requestAnimationFrame(spin)}
}
for(const surface of [boost,globe]){
  surface.addEventListener('pointerdown',e=>{
    if(e.button!==0||paused())return;
    surface.setPointerCapture(e.pointerId);
    hold(true);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(name,()=>hold(false));
}
boost.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();hold(true)}};
boost.onkeyup=boost.onblur=window.onblur=()=>hold(false);
control.addEventListener('click',()=>hold(false));
motion.addEventListener('change',()=>hold(false));

const links=all('nav a');

const sections=links.map(a=>one(a.hash));
const about=one('#about p');
const words=about.textContent.trim().split(/\s+/);
about.replaceChildren();
for(let i=0;i<words.length;i+=4)about.append(make('span','phrase',words.slice(i,i+4).join(' ')+' '));
const timeline=one('#experience>div');
timeline.classList.add('timeline');
const phrases=all('.phrase');
const clamp=v=>Math.max(0,Math.min(1,v));
let pending=false;
function scrollState(){
  pending=false;
  const h=innerHeight;
  const distance=document.documentElement.scrollHeight-h;
  document.documentElement.style.setProperty('--reading',distance>0?clamp(scrollY/distance):0);
  let current=-1;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<h*.38)current=i});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)current=sections.length-1;
  links.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  const r=timeline.getBoundingClientRect();
  timeline.style.setProperty('--fill',clamp((h*.66-r.top)/r.height));
  const rect=about.getBoundingClientRect();
  const p=clamp((h*.95-rect.top)/(h*.36+rect.height*.4));
  phrases.forEach((word,i)=>word.style.setProperty('--tone',.65+.35*clamp(p*(phrases.length+2)-i)));
}
function queueScroll(){if(!pending){pending=true;requestAnimationFrame(scrollState)}}
window.addEventListener('scroll',queueScroll,{passive:true});
window.addEventListener('resize',queueScroll);
scrollState();
all('.buttons a').forEach(a=>{
  const txt=a.textContent;
  const strip=make('span','roll',txt);
  strip.dataset.text=txt;
  a.setAttribute('aria-label',txt);
  strip.setAttribute('aria-hidden','true');
  a.replaceChildren(strip);
});
const contact=one('#contact');
one('h2',contact).textContent='Let’s connect.';
const email=one('a[href^="mailto:"]',contact);
function addCopyButton(link,label,value){
const copy=make('button','copy',label);
copy.setAttribute('aria-live','polite');
link.after(copy);
let copyTimer;
copy.onclick=async()=>{
  clearTimeout(copyTimer);
  try{
    await navigator.clipboard.writeText(value);
    copy.textContent='Copied ✓';
  }catch{
    one('.manual',contact)?.remove();const input=make('input','manual');
    input.value=value;
    input.readOnly=true;
    copy.after(input);
    input.select();
    let ok=false;try{ok=document.execCommand?.('copy')}catch{}
    copy.textContent=ok?'Copied ✓':'Select and copy';
    if(ok)input.remove();else input.onblur=()=>input.remove();
  }
  copyTimer=setTimeout(()=>copy.textContent=label,2400);
};
}
addCopyButton(email,'Copy email',email.href.slice(7));
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const ring=make('div','cursor-ring');
  document.body.append(ring);
  document.addEventListener('pointermove',e=>{
    ring.hidden=paused()||viewer.open;
    ring.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
    ring.classList.toggle('over',!!e.target.closest('button,a[href],canvas'));
    ring.style.opacity=1;
  },{passive:true});
  document.documentElement.onpointerleave=()=>ring.style.opacity=0;
}



// Project gallery. Keep all five original articles as the no-script fallback.
const gallery=one('#projects');
const deck=one('.cards',gallery);
const navNodes=all('.node',sphere);
const topics=[
 'Log collection · Detection rules',
 'GNS3 · VLANs · VPN',
 'Identity management · Group policy',
 'Google Cloud Run · LLM deployment',
 'Transaction data · Budget categories'
];
const toolsRow=make('div','gallery-tools');
const count=make('span','position');
function action(name,label,fn){
 const b=make('button','gallery-action',name);
 b.setAttribute('aria-label',label);
 b.title=label;
 b.onclick=fn;
 return b;
}
const pin=make('div','wheel-pin');
const stage=make('div','wheel-stage');
const head=one('h2',gallery);
toolsRow.append(make('span','drag-note','Scroll or drag ↕'),count);
gallery.append(pin);
pin.append(head,toolsRow,stage);
stage.append(deck);
gallery.classList.add('gallery','wheel');
projects.forEach((card,i)=>{
 const text=make('div','summary');
 const heading=one('h3',card);
 text.append(heading,one('p',card),make('div','topics',topics[i]),one('.repo',card));
 card.append(text);
 card.setAttribute('aria-label',heading.textContent);
 card.setAttribute('aria-roledescription','slide');
});
deck.tabIndex=0;
deck.setAttribute('role','region');
deck.setAttribute('aria-label','Projects. Scroll, drag or use arrow keys to turn the wheel.');
let active=-1,queuedWheel=false;
// The five physical pages wrap behind the front of the drum.
const captions=['Security monitoring','Enterprise network','Cloud security','Model deployment','Data analysis'];
const backTitle=make('div','back-title');
backTitle.setAttribute('aria-hidden','true');
const details=make('div','wheel-description');
const sideTitle=make('h3','');
const sideCopy=make('p','');
const sideTopics=make('div','topics');
const sideRepo=make('a','wheel-repo','GitHub ↗');
const sideOpen=make('button','wheel-open');
sideOpen.onclick=()=>showProject(active);
details.append(sideTitle,sideCopy,sideTopics,sideOpen,sideRepo);
stage.append(backTitle,details);
projects.forEach((card,i)=>{
 const strip=make('div','page-strip');
 strip.append(make('span','',captions[i]),make('span','','0'+(i+1)));
 card.append(strip);
});
// The index steers the shortest path around the drum.
const names=make('div','wheel-names');
names.setAttribute('aria-label','Project index');
stage.append(names);
let indexHover=false,indexFocus=false,faceHover=false,visibleWheel=false;
const entries=projects.map((card,i)=>{
 const item=make('a','project-name',one('h3',card).textContent);
 item.href='#'+card.id;
 function seek(){
   const delta=wrapIndex(i-displayed+projects.length/2)-projects.length/2;
   turnTo(displayed+delta,true);
 }
 item.addEventListener('pointerenter',e=>{
   if(e.pointerType==='touch')return;
   indexHover=true;faceHover=false;seek();
 });
 item.addEventListener('focus',()=>{if(item.matches(':focus-visible')){indexFocus=true;seek()}});
 item.addEventListener('click',e=>{e.preventDefault();seek()});
 names.append(item);
 return item;
});
names.addEventListener('pointerleave',()=>{indexHover=false;scheduleTurn()});
names.addEventListener('focusout',()=>{indexFocus=false;scheduleTurn()});
// A dim return arc, visible through the spaces between front faces.
const echoes=projects.map((card,i)=>{
 const ghost=make('div','return-face');
 ghost.setAttribute('aria-hidden','true');
 ghost.innerHTML=diagram(i);
 deck.append(ghost);
 return ghost;
});
function paintWheel(position){
 const page=wrapIndex(Math.round(position));
 if(active!==page){
   active=page;
   count.textContent='0'+(page+1)+' / 0'+projects.length;
   projects.forEach((card,i)=>{
     one('.preview',card).inert=i!==page;
     card.classList.toggle('current',i===page);
     navNodes[i].classList.toggle('linked',i===page);
     if(i===page)entries[i].setAttribute('aria-current','true');
     else entries[i].removeAttribute('aria-current');
   });
   const current=projects[page];
   backTitle.textContent=captions[page];
   sideTitle.textContent=one('h3',current).textContent;
   sideCopy.textContent=one('p',current).textContent;
   sideTopics.textContent=topics[page];
   sideOpen.textContent=openLabel(page);
   const repo=one('.repo',current);
   sideRepo.hidden=!repo.href;
   if(repo.href)sideRepo.href=repo.href;
   fitBackTitle();
   syncLive();
   if(!paused() && details.animate){
     details.animate([{opacity:.32,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
   }
 }
 const angle=paused()?page:position;
 // Moving pages show the title behind them. They turn solid at each stop and under the pointer.
 const glass=faceHover?1:.8+.2*clamp((.05-Math.abs(angle-Math.round(angle)))/.035);
 projects.forEach((card,i)=>{
   const d=wrapIndex(i-angle+projects.length/2)-projects.length/2,m=Math.abs(d);
   const theta=d*.45;
   const y=232*Math.sin(theta);
   const scale=1-.52*(1-Math.cos(theta));
   const wrap=clamp((2.5-m)*2);
   card.style.visibility='visible';
   card.style.opacity=String((1-.20*m-.075*m*m)*wrap*glass);
   const depth=wrapIndex(i+angle+3)-2.5;
   const ghost=echoes[i];
   ghost.style.transform='translateY('+(depth*110)+'%) scale(.59,.87) rotateX('+(depth*15)+'deg)';
   ghost.style.opacity=String(.34*clamp((2.5-Math.abs(depth))*1.4));
   card.style.zIndex=String(Math.round(10000-3500*m));
   card.style.transform='translateY('+y+'%) scale('+scale+') rotateX('+(-theta*180/Math.PI)+'deg)';
 });
}
// Stretch the title behind the wheel across the whole stage, clear of the description.
function fitBackTitle(){
 backTitle.style.fontSize='100px';
 backTitle.style.top='';
 const range=document.createRange();
 range.selectNodeContents(backTitle);
 const width=range.getBoundingClientRect().width;
 if(!width){backTitle.style.fontSize='';return}
 const size=95*stage.clientWidth/width;
 backTitle.style.fontSize=size+'px';
 const box=sideTitle.parentElement;
 if(getComputedStyle(box).position!=='absolute')return;
 // Capitals reach about .37em below the middle of the line.
 const lowest=box.offsetTop-size*.37-14;
 if(backTitle.offsetTop>lowest)backTitle.style.top=lowest+'px';
}
window.addEventListener('resize',fitBackTitle);
function syncLive(){
 runLive(visibleWheel&&!paused()&&!viewer.open&&!document.hidden?active:-1);
}
// Only direct wheel interaction changes the rotation offset.
const wrapIndex=n=>((n%projects.length)+projects.length)%projects.length;
let offset=0,autoTurn=false,autoEnabled=true,settleTimer;
const targetTurn=()=>offset;
let displayed=0, wheelTime=0, easingFrame=0;
// Each page stops flat for STOP_MS, then the wheel glides to the next one over TRAVEL_MS.
const STOP_MS=2000,TRAVEL_MS=10000;
let stopLeft=STOP_MS;
const glide=t=>t-.6*Math.sin(2*Math.PI*t)/(2*Math.PI);
function advanceWheel(dt){
 if(Math.abs(offset-displayed)>.0008)return;
 if(stopLeft>0){stopLeft-=dt;return}
 const from=Math.floor(offset+1e-6),done=offset-from;
 // Find how far through the glide this position is, so it can resume from anywhere.
 let low=0,high=1;
 for(let i=0;i<24;i++){const mid=(low+high)/2;if(glide(mid)<done)low=mid;else high=mid}
 const t=low+dt/TRAVEL_MS;
 if(t>=1){offset=from+1;stopLeft=STOP_MS}
 else offset=from+glide(t);
 displayed=offset;
}
function readWheel(){
 queuedWheel=false;

 const now=performance.now();
 const dt=Math.min(250,Math.max(1,now-wheelTime));
 wheelTime=now;
 const running=visibleWheel&&autoEnabled&&!paused()&&!viewer.open&&!document.hidden&&!drag&&!indexHover&&!indexFocus&&!faceHover&&!deck.matches(':focus-visible')&&!deck.matches(':has(:focus-visible)');
 if(running)advanceWheel(dt);
 const target=targetTurn();
 if(Math.abs(target-displayed)<.035)autoTurn=false;
 if(easingFrame)cancelAnimationFrame(easingFrame);
 easingFrame=0;
 if(paused()||drag||Math.abs(target-displayed)<.0008){
   displayed=target;
 }else{
   displayed+=(target-displayed)*(1-Math.exp(-dt/(autoTurn?185:90)));

 }
 paintWheel(displayed);
 if(running||Math.abs(target-displayed)>.0008)easingFrame=requestAnimationFrame(readWheel);
}
function followNode(i){
 const delta=wrapIndex(i-displayed+projects.length/2)-projects.length/2;
 turnTo(displayed+delta,true);
 gallery.scrollIntoView({block:'start',behavior:paused()?'instant':'smooth'});
}
function hashSlide(){return projects.findIndex(p=>'#'+p.id===location.hash)}
navNodes.forEach((link,i)=>link.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(hashSlide()!==i)history.pushState(null,'','#'+projects[i].id);
 followNode(i);
}));
window.addEventListener('hashchange',()=>{if(hashSlide()>=0)followNode(hashSlide())});
deck.addEventListener('keydown',e=>{
 const dir={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
 if(!dir)return;
 e.preventDefault();
 deck.focus({preventScroll:true});
 turnTo(Math.round(targetTurn())+dir);
});
let drag=null,blockClick=false;
deck.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||!onWheelFace(e))return;
 blockClick=false;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:targetTurn(),shift:0};
});
window.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const x=drag.x-e.clientX,y=drag.y-e.clientY;
 if(!drag.axis){
   if(Math.max(Math.abs(x),Math.abs(y))<9)return;
   drag.axis=Math.abs(x)>Math.abs(y)?'x':'y';
   deck.setPointerCapture(e.pointerId);
   blockClick=true;
 }
 drag.shift=(drag.axis==='x'?x:y)/Math.min(420,deck.clientWidth*.72);
 turnTo(drag.start+drag.shift);
});
function endDrag(e){
 if(!drag||drag.id!==e.pointerId)return;
 const {start,axis,shift}=drag;
 drag=null;
 if(axis){
   turnTo(Math.round(start)+(Math.abs(shift)>.16?Math.sign(shift)*Math.max(1,Math.round(Math.abs(shift))):0));
   setTimeout(()=>blockClick=false,200);
 }
}
window.addEventListener('pointerup',endDrag);
window.addEventListener('pointercancel',endDrag);
deck.addEventListener('click',e=>{if(blockClick){e.preventDefault();e.stopImmediatePropagation()}},true);

motion.addEventListener('change',readWheel);
control.addEventListener('click',readWheel);
const autoplay=action('Ⅱ','Pause automatic rotation',()=>{
 autoEnabled=!autoEnabled;
 scheduleTurn();
});
toolsRow.append(autoplay);
const wheelArea=()=>deck.getBoundingClientRect();
function scheduleTurn(){
 autoplay.hidden=paused();
 autoplay.textContent=autoEnabled?'Ⅱ':'▶';
 autoplay.title=autoEnabled?'Pause automatic rotation':'Play automatic rotation';
 autoplay.setAttribute('aria-label',autoplay.title);
 const r=wheelArea();
 visibleWheel=r.top>=0&&r.bottom<=innerHeight;
 syncLive();
 if(!easingFrame&&!queuedWheel){queuedWheel=true;requestAnimationFrame(readWheel)}

}
function turnTo(value,automatic=false){
 clearTimeout(settleTimer);
 autoTurn=automatic;
 offset=value;
 stopLeft=STOP_MS;
 readWheel();
 scheduleTurn();
}
function onWheelFace(e){
 const card=e.target.closest('article');
 return projects.includes(card) && Number(card.style.opacity)>.05;
}
function overWheelColumn(e){
 const r=wheelArea();
 const middle=(r.top+r.bottom)/2;
 // The centered deck occupies 46% of the wheel row, including on mobile.
 return e.clientX>=r.left && e.clientX<=r.right &&
   Math.abs(e.clientY-middle)<=r.height/.92 &&
   !e.target.closest('.wheel-names,.wheel-description');
}
stage.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||!e.cancelable||!e.deltaY||drag||viewer.open)return;
 if(!overWheelColumn(e))return;
 e.preventDefault();
 const delta=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
 turnTo(targetTurn()+Math.max(-1,Math.min(1,delta/185)));
 settleTimer=setTimeout(()=>turnTo(Math.round(targetTurn())),175);
},{passive:false});
window.addEventListener('scroll',()=>{autoTurn=false;clearTimeout(settleTimer);scheduleTurn()},{passive:true});
function setFaceHover(value){
 if(value===faceHover)return;
 faceHover=value;
 if(value&&!paused())startTour();else stopTour();
 if(value&&!drag&&!indexHover&&!autoTurn){
   // Settle on the nearest page so it is flat while the pointer is on it.
   offset=Math.round(displayed);
   stopLeft=STOP_MS;
 }
 scheduleTurn();
}
stage.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||drag)return;
 setFaceHover(onWheelFace(e));
},{passive:true});
stage.addEventListener('pointerleave',()=>setFaceHover(false));
deck.addEventListener('focusout',()=>queueMicrotask(scheduleTurn));
window.addEventListener('resize',scheduleTurn);
deck.addEventListener('pointerleave',scheduleTurn);
viewer.addEventListener('close',scheduleTurn);
control.addEventListener('click',scheduleTurn);
motion.addEventListener('change',scheduleTurn);
document.addEventListener('visibilitychange',scheduleTurn);
scheduleTurn();
if(window.ResizeObserver)new ResizeObserver(scheduleTurn).observe(pin);
readWheel();
if(hashSlide()>=0)window.addEventListener('load',()=>followNode(hashSlide()));

const lights=action('Glow','Toggle green glow',()=>{
 const off=document.documentElement.classList.toggle('low-light');
 lights.setAttribute('aria-pressed',!off);
 lights.textContent=off?'Glow off':'Glow';
});
lights.setAttribute('aria-pressed','true');
const clock=make('span','local-clock');
const utility=make('div','utility');
utility.append(lights,clock);
one('.label').after(utility);
function displayTime(){
 clock.textContent='Your local time · '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
}
displayTime();
setInterval(displayTime,30000);
const pointer=one('.cursor-ring');
if(pointer)document.addEventListener('pointermove',e=>{
 pointer.dataset.mode=e.target.closest('.preview')?'Explore':e.target.closest('.cards')?'Drag':e.target.closest('a[href]')?'Open':'';
},{passive:true});


// Expand the selected figure from its actual position on the page.
let sourceFigure,closing=false;
function detailMotion(reverse){
 if(paused()||!sourceFigure)return null;
 const source=sourceFigure.getBoundingClientRect();
 const figure=one('.scene',viewer);
 const target=figure.getBoundingClientRect();
 if(!target.width||!target.height||!source.width)return null;
 const start='translate('+(source.left-target.left)+'px,'+(source.top-target.top)+'px) scale('+(source.width/target.width)+','+(source.height/target.height)+')';
 const timing={duration:reverse?340:490,easing:'cubic-bezier(.22,.76,.22,1)',direction:reverse?'reverse':'normal'};
 figure.animate([{transform:start},{transform:'none'}],timing);
 const edge='inset('+[source.top,innerWidth-source.right,innerHeight-source.bottom,source.left].map(v=>Math.max(0,v)+'px').join(' ')+' round 14px)';
 return viewer.animate([{clipPath:edge},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],timing);
}
function expandDetail(i){
 closing=false;
 sourceFigure=one('.preview .scene',projects[i]);
 viewer.scrollTop=0;
 viewer.classList.remove('leaving');
 detailMotion(false);
}
function closeDetail(){
 if(closing)return;
 closing=true;
 const finish=()=>{viewer.close();closing=false};
 if(!viewer.animate||paused()){finish();return}
 viewer.classList.add('leaving');
 const effect=detailMotion(true);
 if(effect)effect.finished.then(finish,finish);else finish();
}
viewer.addEventListener('cancel',e=>{e.preventDefault();closeDetail()});

// Use the same globe in both positions so its rotation never restarts.
// Miniature hardware silhouettes, drawn locally in a 64-unit coordinate system.
const hardware=[
  // Ethernet switch
  '<path d="M4 28L14 17H51L60 28V46H4Z M4 28H60"/>'+Array.from({length:6},(_,j)=>'<rect x="'+(9+j*8)+'" y="34" width="5" height="6"/>').join(''),
  // Wireless router
  '<path d="M10 35L5 10H9L15 35M49 35L55 10H59L54 35M5 37L14 29H50L59 37V49H5Z M5 37H59 M13 43h2m5 0h2m5 0h2 M23 18Q32 10 41 18M27 23Q32 18 37 23"/>',
  // Mouse
  '<rect x="15" y="5" width="34" height="54" rx="17"/><path d="M15 27H49M32 5V27"/><rect x="29" y="13" width="6" height="10" rx="3"/>',
  // Keyboard
  '<rect x="2" y="14" width="60" height="36" rx="4"/><path d="M7 24H57M7 31H57M7 38H57M18 44H46M15 19V38M23 19V38M31 19V38M39 19V38M47 19V38"/>',
  // Monitor
  '<path d="M27 41L25 52H17V56H47V52H39L37 41Z"/><rect x="3" y="8" width="58" height="37" rx="3"/><path d="M3 38H61M30 41h4M12 25l9-9M19 26l5-5"/>',
  // Processor
  '<rect x="11" y="11" width="42" height="42" rx="4"/><rect x="20" y="20" width="24" height="24" rx="2"/>'+[18,25,32,39,46].map(n=>'<path d="M'+n+' 5v6M'+n+' 53v6M5 '+n+'h6M53 '+n+'h6"/>').join(''),
  // Three rack servers
  [8,25,42].map(y=>'<g transform="translate(0 '+y+')"><rect x="7" width="50" height="14" rx="2"/><path d="M13 7h3m6 0h2m9 0h18"/></g>').join(''),
  // USB drive
  '<path d="M22 24V4H42V24M28 10v4M36 10v4"/><rect x="16" y="22" width="32" height="38" rx="6"/><path d="M27 51h10"/>'
];
// Stagger adjacent lanes. All devices in a lane travel at the same speed.
function fillSpace(sky){
 const devices=Array.from({length:56},(_,i)=>{
   const item=make('div','device');
   const level=(i*7+Math.floor(i/8))%5;
   item.style.cssText='--width:'+(21+level*6)+'px;--alpha:'+(.23+.072*level)+';--tilt:'+(i*137%360)+'deg;--spin:'+(i%2?198:-232)+'deg;--tumble:'+(40+i%23)+'s';
   item.innerHTML='<svg viewBox="0 0 64 64" focusable="false">'+hardware[i%hardware.length]+'</svg>';
   sky.append(item);
   return item;
 });
 function distribute(){
   const w=sky.clientWidth,h=sky.clientHeight;
   if(!w||!h)return;
   const mobile=window.matchMedia('(max-width:700px)').matches;
   const pitch=mobile?62:80;
   const count=Math.min(mobile?28:56,Math.max(1,Math.floor(w/pitch))*Math.max(1,Math.floor((h+60)/pitch)));
   const cols=Math.max(1,Math.ceil(count/Math.max(1,Math.floor((h+60)/pitch))),Math.min(Math.floor(w/pitch),count,Math.round(Math.sqrt(count*w/(h+60)))));
   let index=0;
   for(let c=0;c<cols;c++){
     const rows=Math.round((c+1)*count/cols)-Math.round(c*count/cols);
     const period=rows*(7.5+1.1*Math.sin(c*2.3));
     for(let r=0;r<rows;r++){
       const item=devices[index++];
       item.hidden=false;
       item.style.left=((c+.5)*100/cols)+'%';
       item.style.setProperty('--flight',period+'s');
       item.style.setProperty('--phase',-(r+.5+(c%2 ? .22 : -.22)+.04*Math.sin(index*5))*period/rows+'s');
       item.style.setProperty('--drift',((index%2?1:-1)*Math.min(15,w/cols*.10))+'px');
     }
   }
   devices.slice(count).forEach(item=>item.hidden=true);
 }
 if(window.ResizeObserver)new ResizeObserver(distribute).observe(sky);
 else window.addEventListener('resize',distribute);
 distribute();
}

function installOrbit(){
 const anchor=make('div','orbit-anchor');
 sphere.before(anchor);
 anchor.append(sphere);
 const home=make('a','orbit-home');
 home.href='#';
 home.title='Return to the planet';
 home.setAttribute('aria-label','Return to the planet and project links');
 sphere.append(home);
 const sky=make('div','stardust');
 sky.setAttribute('aria-hidden','true');
 stage.append(sky);
 fillSpace(sky);
 const introSky=make("aside","stardust intro-sky");
 introSky.setAttribute("aria-hidden","true");
 one(".hero").append(introSky);
 fillSpace(introSky);
 let queued=false;
 function position(){
   queued=false;
   const r=anchor.getBoundingClientRect();
   // Fit the docked planet in the page margin. Without room for it, it stays in the intro.
   const page=document.documentElement.clientWidth;
   const end=Math.min(66,(page-Math.min(page*.88,1140))/2-14);
   const fraction=paused()||innerWidth<=900?0:clamp((r.width*.36-r.top)/(r.width*.97));
   const t=fraction*fraction*(3-2*fraction);
   const size=r.width+(end-r.width)*t;
   const x=(page-end-8-r.left)*t;
   const y=(innerHeight-end-14-r.top)*t;
   sphere.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(size/(r.width||1))+')';
   sphere.style.setProperty('--links',clamp(1-t*2));
   sphere.classList.toggle('compact',t>.5);
   home.hidden=t<=.5;
   navNodes.forEach(n=>n.tabIndex=t>.5?-1:0);

 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(position)}}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue);
 motion.addEventListener('change',queue);
 control.addEventListener('click',queue);
 lights.addEventListener('click',queue);
 if(window.ResizeObserver)new ResizeObserver(queue).observe(anchor);
 position();
}
if(sphere.before)installOrbit();






