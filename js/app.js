const {useState,useEffect}=React,h=htm.bind(React.createElement),D=window.D,page=document.body.dataset.page,Q=new URLSearchParams(location.search);
const NAV=[["home","index.html","Home"],["design","design.html","Design"],["development","development.html","Development"],["brand","brand.html","Brand identity"],["about","about.html","About"],["contact","contact.html","Contact"]];
const dark=page==="development"||page==="contact";
const cur=D.projects.find(p=>p.id===Q.get("id"));
const act=page==="project"?(cur&&cur.type==="dev"?"development":"design"):page;
const GH="https://github.com/Trisa-debnath/";
const DEV_PROJECT_ORDER=["erp","edumaster","ecommerce-pro","ecommerce","student-management"];

/* ---- README screenshot loader: supports both common README filename cases ---- */
const cache={};
const NO_SCREENSHOT_FILES=[];
const screenshotCaptions={
"addto-card.png":"A product can be added to the customer's shopping cart.",
"admin.png":"The administration area for managing the online store.",
"cart-page.png":"The shopping cart with selected products and order totals.",
"checkout-page.png":"The checkout form used to place an order.",
"checkout-page1.png":"An additional view of the checkout and order placement flow.",
"dashboard1.png":"The first dashboard view for store operations.",
"dashboard2.png":"An additional dashboard view with store information.",
"home-page.png":"The customer-facing storefront and product discovery page.",
"order page.png":"Order information in the customer purchase flow.",
"order-management.png":"The administrator's order management screen.",
"product-details.png":"Product details including pricing and availability.",
"product-management.png":"The product management screen in the admin area.",
"product.png":"A product listing in the ecommerce storefront."
};
const screenshotTitles={"addto-card.png":"Add to cart","order page.png":"Order page","product.png":"Product listing"};
function loadReadme(repo,extraFiles=[]){const cacheKey=repo+"|"+extraFiles.join("|");return cache[cacheKey]||(cache[cacheKey]=(async()=>{let networkError=false;for(const b of["main","master"]){const base="https://raw.githubusercontent.com/Trisa-debnath/"+repo+"/"+b+"/";
for(const name of["README.md","readme.md"]){let r;try{r=await fetch(base+name)}catch(e){networkError=true;continue}
if(!r.ok)continue;
try{const doc=new DOMParser().parseFromString(DOMPurify.sanitize(marked.parse(await r.text())),"text/html"),shots=[];let heading="",description="";
for(const el of Array.from(doc.body.children)){if(/^H[1-6]$/.test(el.tagName)){heading=el.textContent.trim();description="";continue}
if(el.tagName==="P"&&!el.querySelector("img")){const text=el.textContent.trim();if(text)description=text;continue}
for(const img of el.querySelectorAll("img")){const original=img.getAttribute("src")||"",alt=img.getAttribute("alt")||"",file=original.split(/[?#]/)[0].split("/").pop()||"",local=!/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(original),imageFile=/\.(?:png|jpe?g|webp|gif)$/i.test(file);
if(!local||!imageFile||/badge|shield|logo/i.test(file+" "+alt))continue;
const title=alt.trim()||file.replace(/\.[^.]+$/,"").replace(/[-_]/g," "),hasCaption=description.length>35&&!/some screenshots|project preview/i.test(description),caption=hasCaption?description:(screenshotCaptions[file]||`The ${title} screen from this project.`),src=new URL(original.replace(/^\.?\//,""),base).href;
if(!shots.some(shot=>shot.src===src))shots.push({src,title,description:caption});
}}
for(const filePath of extraFiles){const file=filePath.split("/").pop()||filePath,src=new URL(filePath,base).href,title=screenshotTitles[file]||file.replace(/\.[^.]+$/,"").replace(/[-_]/g," "),description=screenshotCaptions[file]||`The ${title} screen from this project.`;if(!shots.some(shot=>shot.src===src))shots.push({src,title,description})}
return{shots,imgs:shots.map(shot=>shot.src),error:null,branch:b}
}catch(e){return{shots:[],imgs:[],error:"The project README could not be displayed."}}}}
return{shots:[],imgs:[],error:networkError?"Unable to connect to GitHub. Please try again later.":"No README.md or readme.md was found in the project's main or master branch."}})())}
const useReadme=(repo,files)=>{const[r,sr]=useState(undefined),extraFiles=files||NO_SCREENSHOT_FILES;useEffect(()=>{if(repo)loadReadme(repo,extraFiles).then(sr);else sr(null)},[repo,extraFiles]);return r};

const Logo=({c="currentColor",s=40})=>h`<svg viewBox="0 0 48 48" width=${s} height=${s}><g fill="none" stroke=${c} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h19M14.5 12v24"/><path d="M29 12v24h3a12 12 0 0 0 0-24z"/></g><circle cx="24" cy="38" r="3.2" fill="#14B8A6"/></svg>`;
function Header(){const[o,so]=useState(false);
return h`<header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b-[1px] border-ink/10 text-ink"><div className="mx-auto max-w-6xl px-3 h-16 flex items-center justify-between">
<a href="index.html" className="font-display font-bold text-xl flex items-center gap-2"><${Logo} s=${34}/>Trisa Debnath</a>
<nav id="primary-navigation" aria-label="Primary navigation" className=${"lg:flex lg:static lg:flex-row lg:p-0 lg:shadow-none gap-1 "+(o?"flex flex-col absolute left-0 right-0 top-16 bg-white p-3 shadow-xl":"hidden")}>${NAV.map(([k,u,l])=>h`<a key=${k} href=${u} aria-current=${k===act?"page":null} className=${"px-3 py-2 rounded-full font-medium transition "+(k===act?"bg-ink text-white":"hover:bg-ink/5")}>${l}</a>`)}</nav>
<button className="lg:hidden w-11 h-11 rounded-full border-[1px] border-ink/20" aria-label=${o?"Close menu":"Open menu"} aria-controls="primary-navigation" aria-expanded=${o} onClick=${()=>so(!o)}>${o?"✕":"☰"}</button></div></header>`}
function Footer(){const L=[["Email",D.me.email,"mailto:"+D.me.email],["LinkedIn","trisa-debnath",D.me.linkedin],["GitHub","Trisa-debnath",D.me.github],["Behance","Trisa-debnath",D.me.behance]];
return h`<footer className="mt-24 bg-[#08131f] text-white"><div className="mx-auto max-w-6xl px-3 py-5"><div className="row g-4 py-4">
<div className="col-lg-5"><div className="flex items-center gap-2 font-display font-bold text-2xl"><${Logo} s=${40}/>Trisa Debnath</div><p className="opacity-70 mt-3 max-w-sm">UI/UX designer, brand identity designer and full-stack Laravel developer based in Dhaka, Bangladesh.</p><a href="contact.html" className="btn btn-light rounded-pill px-4 py-2 fw-semibold mt-2">Start a project</a></div>
<div className="col-6 col-lg-3"><h3 className="font-display font-bold text-lg mb-3">Pages</h3><ul className="space-y-2 opacity-80">${NAV.map(([k,u,l])=>h`<li key=${k}><a href=${u} className="hover:text-tl">${l}</a></li>`)}</ul></div>
<div className="col-6 col-lg-4"><h3 className="font-display font-bold text-lg mb-3">Find me</h3><ul className="space-y-2 opacity-80">${L.map(([t,x,u])=>h`<li key=${t}><a href=${u} target=${t==="Email"?null:"_blank"} rel="noopener" className="hover:text-tl break-all">${t}: ${x}</a></li>`)}</ul></div></div>
<div className="border-t-[1px] border-white/10 pt-4 flex flex-wrap justify-between gap-2 text-sm opacity-70"><span>© 2026 Trisa Rani Debnath. All rights reserved.</span><a href="#top" onClick=${e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"})}}>Back to top ↑</a></div></div></footer>`}
const Wrap=({children})=>{useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vis");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".rv:not(.vis)").forEach(n=>io.observe(n));return()=>io.disconnect()});
return h`<${React.Fragment}><${Header}/><main id="top" className="mx-auto max-w-6xl px-3">${children}</main><${Footer}/><//>`};
const Btn=({href,children,o,ext,cls=""})=>h`<a href=${href} target=${ext?"_blank":null} rel=${ext?"noopener":null} className=${"btn rounded-pill px-4 py-3 fw-semibold transition hover:-translate-y-0.5 "+(o?"btn-outline-"+(dark?"light":"dark"):"btn-"+(dark?"light":"dark"))+" "+cls}>${children}</a>`;
const Title=({k,t,s})=>h`<div className="pt-5 pb-4 up"><p className="font-semibold text-tl mb-2">${k}</p><h1 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] max-w-3xl">${t}</h1>${s&&h`<p className="mt-3 text-lg opacity-70 max-w-2xl">${s}</p>`}</div>`;
function Img({srcs,t,cls="",hide,onFail}){const[i,si]=useState(0);const list=[].concat(srcs).filter(Boolean);
const fail=i>=list.length;useEffect(()=>{if(fail&&onFail)onFail()},[fail]);
if(fail){return hide?null:h`<div className=${"grid place-items-center text-white font-display font-bold text-2xl p-3 text-center "+cls} style=${{background:"linear-gradient(135deg,#0F2A43,#14B8A6)",minHeight:120}}>${t}</div>`}
return h`<img key=${list[i]} src=${list[i]} alt=${t} loading="lazy" onError=${()=>si(i+1)} className=${"object-cover "+cls}/>`}
const Tags=({a,d})=>h`<div className="flex flex-wrap gap-2">${a.map(s=>h`<span key=${s} className=${"text-xs font-medium px-3 py-1 rounded-full border-[1px] "+(d?"bg-white/10 border-white/20":"bg-ink/5 border-ink/10")}>${s}</span>`)}</div>`;
function Card({p}){const rd=useReadme(p.repo,p.screenshotFiles),dv=p.type==="dev";
return h`<article className="project-card group bg-white text-ink rounded-3xl overflow-hidden border-[1px] border-ink/10 h-full transition duration-300"><div className="project-card-image overflow-hidden"><${Img} srcs=${[p.cover,rd&&rd.imgs&&rd.imgs[0]]} t=${p.title} cls="w-full aspect-[16/10] transition duration-500"/></div><div className="p-4 space-y-2"><p className="text-sm font-semibold text-teal-700 mb-1">${p.kind}</p><h3 className="font-display font-bold text-2xl">${p.title}</h3><p className="opacity-70">${p.summary}</p><${Tags} a=${p.stack.slice(0,4)}/><a href=${"project.html?id="+p.id} className="project-card-cta">${dv?"See project and build story →":"See design details →"}</a></div></article>`}
const Grid=({a,cls="col-md-6 col-lg-4"})=>h`<div className="row g-4">${a.map(p=>h`<div key=${p.id} className=${cls+" rv"}><${Card} p=${p}/></div>`)}</div>`;
const byT=t=>{const projects=D.projects.filter(p=>p.type===t);return t==="dev"?projects.sort((a,b)=>DEV_PROJECT_ORDER.indexOf(a.id)-DEV_PROJECT_ORDER.indexOf(b.id)):projects};

function Home(){
const[activeRole,setActiveRole]=useState(null),[pinnedRole,setPinnedRole]=useState(null),roles={
designer:{eyebrow:"UI/UX · Brand identity",title:"Designer",description:"Interfaces and brands that feel clear, calm and a little bit special.",image:"assets/profile-home.png",href:"design.html",link:"See design work →"},
developer:{eyebrow:"Laravel · React · MySQL",title:"developer",description:"Full-stack web apps, from database to the last button.",image:"assets/profile.jpg",href:"development.html",link:"See development →"}
},selected=activeRole&&roles[activeRole];
const leavePreview=()=>{if(!pinnedRole)setActiveRole(null)};
const pinPreview=role=>{setActiveRole(role);setPinnedRole(role)};
const closePreview=()=>{setActiveRole(null);setPinnedRole(null)};
return h`<${Wrap}>
<section className="pt-4 up"><div className="home-split" onMouseLeave=${leavePreview} onBlur=${e=>{if(!e.currentTarget.contains(e.relatedTarget))leavePreview()}}>
${selected?h`<article className=${"home-feature "+(activeRole==="developer"?"home-feature-developer mono":"home-feature-designer")} onClick=${e=>{if(!pinnedRole&&!e.target.closest("a,button"))setPinnedRole(activeRole)}}>
<div className="home-feature-image"><img src=${selected.image} alt=${activeRole==="developer"?"Trisa Debnath — portrait":"Trisa Debnath — profile portrait"} /></div>
<div className="home-feature-copy"><p className="home-feature-eyebrow">${selected.eyebrow}</p><h2 className="font-display font-bold">${activeRole==="developer"?h`<span className="text-tl">${"<"}</span>developer<span className="text-tl">${"/>"}</span>`:selected.title}</h2><p className="home-feature-description">${selected.description}</p><a className="home-feature-link" href=${selected.href}>${selected.link}</a></div>
<button type="button" className="home-feature-close" aria-label="Close preview" onClick=${closePreview}>×</button></article>`:h`<button type="button" className="home-role home-role-designer" onMouseEnter=${()=>{if(!pinnedRole)setActiveRole("designer")}} onFocus=${()=>pinPreview("designer")} onClick=${()=>pinPreview("designer")}><p className="font-semibold text-tl mb-2">UI/UX · Brand identity</p><h2 className="font-display font-bold leading-none mb-3">Designer</h2><p className="home-role-copy">Interfaces and brands that feel clear, calm and a little bit special.</p><span className="font-semibold mt-3">Preview design work →</span></button>
<button type="button" className="home-role home-role-developer mono" onMouseEnter=${()=>{if(!pinnedRole)setActiveRole("developer")}} onFocus=${()=>pinPreview("developer")} onClick=${()=>pinPreview("developer")}><p className="text-tl mb-2">Laravel · React · MySQL</p><h2 className="font-bold leading-none mb-3"><span className="text-tl">${"<"}</span>developer<span className="text-tl">${"/>"}</span></h2><p className="home-role-copy">Full-stack web apps, from database to the last button.</p><span className="font-semibold mt-3">Preview development →</span></button>
<div className="home-portrait" role="img" aria-label="Trisa Debnath"><img src="assets/profile-home.png" alt="Trisa Debnath"/></div>`}</div></section>
<section className="mt-5 pt-4 row g-4 items-center rv"><div className="col-md-8"><p className="inline-flex items-center gap-2 text-sm font-medium bg-white rounded-full px-3 py-1 border-[1px] border-ink/10"><span className="w-2 h-2 rounded-full bg-green-500"></span>Open to jobs and freelance work</p><h1 className="font-display font-bold text-4xl md:text-5xl leading-tight mt-3">Hi, I’m Trisa. I design it, then I build it.</h1><p className="text-lg opacity-70 mt-3 max-w-2xl">UI/UX designer, brand identity designer and full-stack Laravel developer from Dhaka. One person from first sketch to a working product.</p></div><div className="col-md-4 flex flex-wrap gap-2 md:justify-end"><${Btn} href="contact.html">Get in touch<//><${Btn} href="about.html" o=${true}>About me<//></div></section>
<section className="mt-5 pt-4 rv"><div className="row g-3">${[["design.html","UI/UX design","Prototypes and interface design","assets/brand/nutrimove/ui-overview.webp","service-design"],["development.html","Web development","Laravel apps with full build stories","assets/development-visual.svg","service-development"],["brand.html","Brand identity","Logos, posters and visual systems","assets/brand/nutrimove/cover.webp","service-brand"]].map(([u,t,s,img,c])=>h`<div key=${u} className="col-md-4"><a href=${u} className=${"home-service-card "+c}><img src=${img} alt="" loading="lazy"/><span className="home-service-arrow" aria-hidden="true">↗</span><span className="home-service-copy"><b className="font-display">${t}</b><span>${s}</span></span></a></div>`)}</div></section>
<section className="mt-5 pt-4"><div className="flex items-end justify-between mb-3"><h2 className="font-display font-bold text-3xl">Development</h2><a href="development.html" className="font-semibold underline">All</a></div><${Grid} a=${byT("dev").slice(0,3)}/></section>
<section className="mt-5 pt-3"><div className="flex items-end justify-between mb-3"><h2 className="font-display font-bold text-3xl">UI/UX design</h2><a href="design.html" className="font-semibold underline">All</a></div><${Grid} a=${byT("ux").slice(0,3)}/></section>
<section className="mt-5 pt-4 rv"><div className="row g-0 rounded-[2rem] overflow-hidden bg-ink text-white"><div className="col-md-6 p-5 flex flex-col justify-center"><p className="text-tl font-semibold mb-2">Brand identity</p><h2 className="font-display font-bold text-4xl">NutriMove</h2><p className="opacity-75 mt-2">Logo, social posters, website and UI/UX for a wellness brand, all in one visual system.</p><div className="mt-2"><${Btn} href="brand.html">See the identity<//></div></div><div className="col-md-6"><${Img} srcs=${[D.brand[0].visuals[1].images[0]]} t="NutriMove campaign artwork" cls="w-full h-full min-h-[260px]"/></div></div></section><//>`}

function Design(){return h`<${Wrap}><${Title} k="UI/UX design" t="Interfaces designed to be easy, then tested as clickable prototypes." s="Every project links to the full Figma prototype, with the design details inside."/><${Grid} a=${byT("ux")}/>
<div className="mt-5 pt-3 rv"><a href="brand.html" className="block rounded-3xl bg-white border-[1px] border-ink/10 p-4 hover:shadow-xl transition"><b className="font-display text-2xl">Looking for logos and brand visuals?</b><span className="block opacity-70">See the NutriMove brand identity →</span></a></div><//>`}
function Development(){return h`<${Wrap}><${Title} k="Web development" t="Laravel applications, with the full story behind each one." s="Open a project to explore its goal, features, workflow, GitHub-detected languages and screenshots when available."/><${Grid} a=${byT("dev")} cls="col-md-6"/>
<div className="mt-5 pt-3 rv"><${Btn} href=${D.me.github} ext=${true}>All repositories on GitHub ↗<//></div><//>`}

function ProjectDetails({p}){const[active,sa]=useState(0),detail=p.details[active];
useEffect(()=>sa(0),[p.id]);
return h`<section className="mt-5 pt-4 rv"><p className="project-eyebrow">Project breakdown</p><h2 className="font-display font-bold text-3xl mb-3">Explore the project</h2>
<div className="project-detail-tabs" role="group" aria-label="Project detail sections">${p.details.map((item,i)=>h`<button key=${item.label} type="button" className=${"project-detail-tab "+(active===i?"is-active":"")} aria-pressed=${active===i} onClick=${()=>sa(i)}>${item.label}</button>`)}</div>
<div className="project-detail-panel" aria-live="polite"><p className="project-eyebrow">${detail.label}</p><h3 className="font-display font-bold text-2xl">${detail.heading}</h3>
${detail.paragraphs&&h`<div className="project-detail-copy">${detail.paragraphs.map((text,i)=>h`<p key=${i}>${text}</p>`)}</div>`}
${detail.items&&h`<ul className="project-detail-list">${detail.items.map((text,i)=>h`<li key=${i}><span aria-hidden="true">✓</span>${text}</li>`)}</ul>`}
${detail.groups&&h`<div className="project-detail-groups">${detail.groups.map(group=>h`<article key=${group.title} className="project-detail-group"><h4>${group.title}</h4><p>${group.text}</p></article>`)}</div>`}
</div></section>`}

function ProjectCarousel({p,shots,loading,error,onOpen,modalOpen}){const[index,si]=useState(0),[paused,sp]=useState(false),[broken,sb]=useState(false),shot=shots[index];
useEffect(()=>{si(0);sb(false)},[p.id,shots.length]);
useEffect(()=>{if(shots.length<2||paused||modalOpen)return;const timer=setInterval(()=>si(current=>(current+1)%shots.length),5500);return()=>clearInterval(timer)},[shots.length,paused,modalOpen]);
useEffect(()=>sb(false),[p.id,index]);
const move=step=>si(current=>(current+step+shots.length)%shots.length);
return h`<section className="project-screenshots mt-5 pt-4 rv"><div className="project-screenshots-heading"><div><p className="project-eyebrow">Visual walkthrough</p><h2 className="font-display font-bold text-3xl">Project screenshots</h2></div>${!loading&&!error&&shots.length>0&&h`<span className="project-screenshot-count">${index+1} / ${shots.length}</span>`}</div>
${loading?h`<p className="project-message" role="status">Loading screenshot details from GitHub…</p>`:error?h`<p className="project-message" role="status">${error} The project details remain available above; visit GitHub for the latest repository content.</p>`:!shots.length?h`<p className="project-message" role="status">No screenshots are currently documented in this repository's README. Add project screenshots there and they will appear in this gallery.</p>`:h`<div className="project-carousel" onMouseEnter=${()=>sp(true)} onMouseLeave=${()=>sp(false)} onFocus=${()=>sp(true)} onBlur=${e=>{if(!e.currentTarget.contains(e.relatedTarget))sp(false)}}>
<div className="project-carousel-image">${broken?h`<div className="project-image-error" role="status">This screenshot could not be loaded from GitHub.</div>`:h`<button type="button" className="project-screenshot-open" aria-label=${"Open larger view of "+shot.title} onClick=${()=>onOpen(shot)}><img src=${shot.src} alt=${shot.title} onError=${()=>sb(true)}/><span>Enlarge image ↗</span></button>`}</div>
<div className="project-carousel-content"><p className="project-eyebrow">Screenshot ${index+1} of ${shots.length}</p><h3 className="font-display font-bold text-2xl">${shot.title}</h3><p className="project-screenshot-description">${shot.description}</p>
<div className="project-carousel-controls"><button type="button" aria-label="Previous screenshot" disabled=${shots.length<2} onClick=${()=>move(-1)}>← Previous</button><button type="button" aria-label="Next screenshot" disabled=${shots.length<2} onClick=${()=>move(1)}>Next →</button></div>
<div className="project-carousel-progress" role="progressbar" aria-label="Screenshot position" aria-valuemin="1" aria-valuemax=${shots.length} aria-valuenow=${index+1}><span style=${{width:((index+1)/shots.length*100)+"%"}}></span></div></div></div>`}</section>`}

function Project(){const p=cur,dev=p&&p.type==="dev",rd=useReadme(dev&&p.repo,dev&&p.screenshotFiles),[open,so]=useState(false),[lb,sl]=useState(null);
useEffect(()=>{const k=e=>e.key==="Escape"&&sl(null);addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
if(!p)return h`<${Wrap}><${Title} k="Not found" t="That project doesn’t exist."/><${Btn} href="development.html">Back to work<//><//>`;
const siblings=byT(p.type),i=siblings.indexOf(p),nx=siblings[(i+1)%siblings.length],ui=D.brand[0]&&D.brand[0].visuals.find(v=>v.title==="Website UI/UX"),localShots=!dev&&p.id==="nutrimove"&&ui?ui.images.slice(1).map((src,n)=>({src,title:`${ui.title} visual ${n+1}`,description:ui.description})):[],screenshots=dev?(rd&&!rd.error?rd.shots:[]):localShots;
return h`<${Wrap}><a href=${dev?"development.html":"design.html"} className="inline-block mt-4 font-semibold">← ${dev?"All development":"All design"}</a>
<div className="row g-4 mt-1 items-center up"><div className="col-md-6"><p className="font-semibold text-teal-700 mb-1">${p.kind}</p><h1 className="font-display font-bold text-4xl md:text-6xl leading-tight">${p.title}</h1><p className="text-lg opacity-75 mt-3">${p.about}</p><div className="mt-3"><${Tags} a=${p.stack}/></div>
${dev&&p.languages&&h`<div className="project-languages mt-4"><p className="project-eyebrow">GitHub-detected languages</p><${Tags} a=${p.languages}/></div>`}
<div className="flex flex-wrap gap-2 mt-4">${p.links.map(([l,u])=>h`<${Btn} key=${u} href=${u} ext=${true}>${l} ↗<//>`)}${p.extra&&h`<${Btn} href=${p.extra[0]} o=${true}>${p.extra[1]}<//>`}</div></div>
<div className="col-md-6"><${Img} srcs=${[p.cover,rd&&rd.imgs&&rd.imgs[0]]} t=${p.title} cls="w-full aspect-[4/3] rounded-3xl shadow-2xl border-[1px] border-ink/10"/></div></div>
${dev&&p.details&&h`<${ProjectDetails} p=${p}/>`}
${(dev||localShots.length>0)&&h`<${ProjectCarousel} p=${p} shots=${screenshots} loading=${dev&&rd===undefined} error=${dev&&rd?rd.error:null} modalOpen=${Boolean(lb)} onOpen=${shot=>sl(shot)}/>`}
${!dev&&h`<section className="mt-5 pt-4"><button type="button" onClick=${()=>so(!open)} aria-expanded=${open} className="w-full flex items-center justify-between bg-ink text-white rounded-2xl px-4 py-4 font-display font-bold text-xl"><span>Design details and process</span><span className="text-2xl">${open?"−":"+"}</span></button>${open&&h`<div className="mt-3 bg-white border-[1px] border-ink/10 rounded-3xl p-4 up"><div className="space-y-3">${p.notes.map(([t,x])=>h`<div key=${t}><h3 className="font-display font-bold text-lg text-teal-700">${t}</h3><p className="mb-0 opacity-80">${x}</p></div>`)}</div></div>`}</section>`}
${nx&&nx!==p&&h`<a href=${"project.html?id="+nx.id} className="mt-5 block bg-white border-[1px] border-ink/10 rounded-3xl p-4 hover:shadow-xl transition"><span className="opacity-60 text-sm">Next ${dev?"development":"design"} project</span><b className="block font-display text-2xl">${nx.title} →</b></a>`}
${lb&&h`<div className="image-lightbox" role="dialog" aria-modal="true" aria-label=${"Image preview: "+lb.title} onClick=${()=>sl(null)}><button type="button" className="image-lightbox-close" aria-label="Close image preview" onClick=${()=>sl(null)}>×</button><img src=${lb.src} alt=${lb.title} onClick=${e=>e.stopPropagation()} className="max-h-[92vh] max-w-full rounded-2xl"/></div>`}<//>`}

function VisualGallery({section,onOpen}){return h`<section className="brand-gallery rv"><div className="brand-section-heading"><p className="brand-kicker">NutriMove / ${section.title}</p><h2 className="font-display font-bold">${section.title}</h2><p>${section.description}</p></div><div className="brand-visual-grid">${section.images.map((src,i)=>h`<button key=${src} type="button" className="brand-visual" aria-label=${"View "+section.title+" image "+(i+1)} onClick=${()=>onOpen(src)}><img src=${src} alt=${section.title+" design "+(i+1)} loading="lazy"/><span>View visual <b>↗</b></span></button>`)}</div></section>`}
function Brand(){const brand=D.brand[0],[lb,sl]=useState(null);
useEffect(()=>{const k=e=>e.key==="Escape"&&sl(null);addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
return h`<${Wrap}><section className="brand-hero up"><div className="brand-hero-copy"><p className="brand-kicker">Selected brand identity / Digital launch</p><h1 className="font-display font-bold">${brand.title}</h1><p className="brand-hero-tagline">${brand.tagline}</p><p className="brand-hero-description">${brand.description}</p><div className="brand-hero-facts"><span>${brand.category}</span><span>${brand.audience}</span></div><div className="flex flex-wrap gap-2 mt-4"><${Btn} href=${D.me.nutrimove} ext=${true}>View full Behance case study ↗<//><${Btn} href="project.html?id=nutrimove" o=${true}>Explore the UI/UX<//></div></div><div className="brand-hero-cover"><img src=${brand.cover} alt="NutriMove brand identity cover artwork" fetchpriority="high"/></div></section>
<section className="brand-message rv"><div><p className="brand-kicker">The core idea</p><h2 className="font-display font-bold">${brand.message}</h2></div><p>NutriMove Digital supports busy adults in building healthier everyday habits through practical nutrition guidance, movement and a welcoming digital experience.</p><div className="brand-offer"><span>Digital offer</span><strong>${brand.offer}</strong></div></section>
<section className="brand-logo-panel rv"><div className="brand-logo-copy"><p className="brand-kicker">01 / Logo design</p><h2 className="font-display font-bold">A mark for growth and movement.</h2><p>The logo combines an abstract human figure with leaf-inspired forms. Its green-to-teal gradient reflects freshness, natural growth and well-being.</p><p className="brand-logo-variants">Primary logo · Standalone icon · Monochrome variations</p></div><button type="button" className="brand-logo-image" aria-label="View NutriMove logo" onClick=${()=>sl(brand.logo)}><img src=${brand.logo} alt="NutriMove logo: a human figure and leaf mark in a green-to-teal gradient"/></button></section>
${brand.visuals.map((section,i)=>h`<${VisualGallery} key=${section.title} section=${section} onOpen=${sl}/>`)}
<section className="brand-end rv"><div><p className="brand-kicker">See the complete process</p><h2 className="font-display font-bold">From identity to a digital wellness experience.</h2><p>Explore the full case study and prototype for the details behind each visual and screen.</p></div><div className="flex flex-wrap gap-2"><${Btn} href=${D.me.nutrimove} ext=${true}>Full Behance case study ↗<//><${Btn} href="project.html?id=nutrimove" o=${true}>Open UI/UX project<//></div></section>
${lb&&h`<div className="image-lightbox" role="dialog" aria-modal="true" aria-label="NutriMove visual preview" onClick=${()=>sl(null)}><button type="button" className="image-lightbox-close" aria-label="Close image preview" onClick=${()=>sl(null)}>×</button><img src=${lb} alt="Enlarged NutriMove portfolio visual" onClick=${e=>e.stopPropagation()} className="max-h-[92vh] max-w-full rounded-2xl"/></div>`}<//>`}

function About(){const Box=({t,a})=>h`<div className="bg-white border-[1px] border-ink/10 rounded-3xl p-4 h-full"><h3 className="font-display font-bold text-xl mb-2">${t}</h3><ul className="space-y-1 opacity-80">${a.map(x=>h`<li key=${x}>${x}</li>`)}</ul></div>`;
return h`<${Wrap}><${Title} k="About" t="A designer who also writes the code."/>
<div className="row g-5 items-center"><div className="col-md-7 space-y-3 text-lg opacity-85"><p>I’m Trisa Rani Debnath, a Computer Science and Engineering graduate from Bangladesh with a passion for web development, UI/UX design and creative visual design.</p><p>I enjoy turning ideas into functional, visually engaging digital experiences. I build responsive, user-friendly web applications with Laravel, PHP, JavaScript, React and MySQL, and I create interfaces, graphics and brand identities with the same attention to detail.</p><p>I believe great digital products combine function, usability and good looks, and I’m looking for opportunities to collaborate on projects that matter.</p></div><div className="col-md-5"><img src="assets/profile.jpg" alt="Trisa Debnath" className="rounded-3xl w-full max-w-sm aspect-[4/5] object-cover shadow-2xl mx-auto"/></div></div>
<div className="row g-3 mt-4 rv">${[["Design",["Figma, user research, personas, user flows","Mobile app design","Logo concepts and brand identity","Photoshop, Canva"]],["Development",["Laravel, PHP, MVC, Livewire, Livewire Volt","MySQL, Eloquent ORM, migrations","HTML5, CSS3, JavaScript, React.js, Bootstrap, Tailwind CSS","Git, GitHub, SSLCommerz, Stripe"]],["Marketing and AI",["Digital marketing strategy and campaign planning","Lead generation and data research","Generative AI and prompt writing","AI video, CapCut, storyboarding"]],["Strengths",["Problem-solving and debugging","Analytical and creative thinking","Team collaboration","Adaptability and quick learning"]]].map(([t,a])=>h`<div key=${t} className="col-md-6"><${Box} t=${t} a=${a}/></div>`)}</div>
<h2 className="font-display font-bold text-3xl mt-5 pt-4 mb-3">Education and training</h2><div className="row g-3 rv"><div className="col-md-6"><${Box} t="Education" a=${["B.Sc. in CSE, Northern University Bangladesh, 2026 (result pending)","Diploma in Computer Technology, Cumilla Polytechnic Institute, 2022, CGPA 3.77 / 4.00","SSC, Tulpai Darashahi High School, 2018, GPA 4.89 / 5.00"]}/></div><div className="col-md-6"><${Box} t="Training" a=${["AI Driven Freelancing, SICIP-BACCO Program, SkyTech Global Ltd (Sep to Nov 2026)","Laravel Development Bootcamp, kodeeo Ltd (Oct 2022 to Jan 2023)"]}/></div></div><//>`}

function ContactIcon({type}){return h`<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
${type==="email"&&h`<rect x="6" y="10" width="36" height="28" rx="6"/><path d="m8 14 16 13 16-13"/>`}
${type==="linkedin"&&h`<rect x="7" y="7" width="34" height="34" rx="6"/><circle cx="15" cy="16" r="2"/><path d="M15 22v12m7-12v12m0-7c0-4 2-6 6-6s6 2 6 6v7"/>`}
${type==="github"&&h`<circle cx="24" cy="24" r="17"/><path d="m18 17-6 7 6 7m12-14 6 7-6 7m-5-15-5 16"/>`}
${type==="behance"&&h`<text x="8" y="33" font-family="Arial,sans-serif" font-size="27" font-weight="700" fill="currentColor" stroke="none">Bē</text>`}
</svg>`}
function Contact(){const L=[
["email","Email",D.me.email,"mailto:"+D.me.email,"Send me an email"],
["linkedin","LinkedIn","Trisa Debnath",D.me.linkedin,"Connect professionally"],
["github","GitHub","Trisa-debnath",D.me.github,"Explore my code and projects"],
["behance","Behance","Trisa-debnath",D.me.behance,"View my design portfolio"]
];
return h`<${Wrap}><${Title} k="Contact" t="Let’s make something good together." s="Choose your preferred way to get in touch."/>
<section className="contact-grid" aria-label="Ways to contact Trisa">${L.map(([id,label,value,url,description])=>h`<a key=${id} className="contact-method" href=${url} target=${id==="email"?null:"_blank"} rel=${id==="email"?null:"noopener noreferrer"}><span className="contact-method-icon"><${ContactIcon} type=${id}/></span><span className="contact-method-copy"><b>${label}</b><span>${value}</span><small>${description}</small></span><span className="contact-method-arrow" aria-hidden="true">↗</span></a>`)}</section><//>`}

const Pages={home:Home,design:Design,development:Development,project:Project,brand:Brand,about:About,contact:Contact};
if(page==="project"&&cur){document.title=cur.title+" — Trisa Debnath";const description=document.querySelector('meta[name="description"]'),socialTitle=document.querySelector('meta[property="og:title"]'),socialDescription=document.querySelector('meta[property="og:description"]');if(description)description.content=cur.summary;if(socialTitle)socialTitle.content=document.title;if(socialDescription)socialDescription.content=cur.summary}
ReactDOM.createRoot(document.getElementById("root")).render(h`<${Pages[page]}/>`);
