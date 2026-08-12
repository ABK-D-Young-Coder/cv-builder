const $=s=>document.querySelector(s);
const fields=["name","title","email","phone","location","website","summary","interests","awards","references","custom"];
const state={template:"classic",skills:[],experience:[],education:[],project:[],cert:[],language:[]};
const templates=[
["classic","Classic","Traditional & professional"],["modern","Modern","Bold contemporary"],["minimal","Minimal","Clean & elegant"],["elegant","Elegant","Sophisticated serif"],["corporate","Corporate","Business focused"],["creative","Creative","Distinctive portfolio"],["tech","Tech Dark","Developer focused"],["executive","Executive","Leadership & senior roles"],["academic","Academic","Research & education"],["designer","Designer","Creative studio"],["simple","Simple","Straightforward ATS"],["bold","Bold","Strong visual impact"],["royal","Royal","Premium elegant"],["fresh","Fresh","Modern green"],["startup","Startup","Energetic startup"],["legal","Legal","Formal professional"],["health","Health","Healthcare focused"],["ats","ATS Pro","Applicant tracking friendly"],["compact","Compact","Space efficient"],["international","International","Global career format"]
];
const configs={experience:[["role","Job title"],["company","Company"],["start","Start date"],["end","End date"],["description","Description","full"]],education:[["degree","Degree / qualification"],["school","School / institution"],["start","Start date"],["end","End date"],["description","Details","full"]],project:[["name","Project name"],["link","Project link"],["description","Project description","full"]],cert:[["name","Certification"],["issuer","Issuing organization"],["date","Date"]],language:[["name","Language"],["level","Proficiency"]]};

function esc(v){return String(v||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function setupTemplates(){
 $("#templateSelect").innerHTML=templates.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("");
 renderTemplateCards();
}
function renderTemplateCards(){
 const q=$("#templateSearch").value.toLowerCase();
 const list=templates.filter(t=>(t[1]+" "+t[2]).toLowerCase().includes(q));
 $("#templateCount").textContent=`${list.length} templates`;
 $("#templateGrid").innerHTML=list.map(t=>`<button class="template-card ${state.template===t[0]?"selected":""}" data-template="${t[0]}"><div class="mock ${["modern","tech","bold"].includes(t[0])?"dark":""}"><b>Your Name</b><span>${t[1]}</span><hr><i></i><i></i><i></i><i></i></div><strong>${t[1]}</strong><small>${t[2]}</small></button>`).join("");
 document.querySelectorAll(".template-card").forEach(b=>b.onclick=()=>applyTemplate(b.dataset.template));
}
function applyTemplate(t){state.template=t;$("#templateSelect").value=t;renderTemplateCards();renderPaper();showView("builder")}
function renderItem(type,item,i){
 return `<div class="item"><button class="remove" data-remove="${type}" data-i="${i}">Remove</button><div class="item-grid">${configs[type].map(([k,p,full])=>`<label class="${full?"full":""}">${p}<${k==="description"?"textarea":"input"} data-t="${type}" data-i="${i}" data-k="${k}" rows="${k==="description"?4:1}" placeholder="${p}">${k==="description"?esc(item[k]||""):""}</${k==="description"?"textarea":"input"}></label>`).join("")}</div></div>`;
}
function renderList(type){
 const el=$("#"+(type==="cert"?"certList":type==="language"?"languageList":type+"List"));
 el.innerHTML=state[type].map((x,i)=>renderItem(type,x,i)).join("");
 el.querySelectorAll("[data-t]").forEach(inp=>{inp.value=state[inp.dataset.t][+inp.dataset.i][inp.dataset.k]||"";inp.oninput=()=>{state[inp.dataset.t][+inp.dataset.i][inp.dataset.k]=inp.value;renderPaper();progress()}});
 el.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{state[b.dataset.remove].splice(+b.dataset.i,1);renderList(b.dataset.remove);renderPaper();progress()});
}
document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{state[b.dataset.add].push({});renderList(b.dataset.add);progress()});
fields.forEach(id=>$("#"+id).oninput=()=>{renderPaper();progress()});
$("#addSkill").onclick=addSkill;$("#skillInput").onkeydown=e=>{if(e.key==="Enter")addSkill()};
function addSkill(){let v=$("#skillInput").value.trim();if(v){state.skills.push(v);$("#skillInput").value="";renderSkills();renderPaper();progress()}}
function renderSkills(){$("#skills").innerHTML=state.skills.map((s,i)=>`<span class="tag">${esc(s)} <button data-skill="${i}">×</button></span>`).join("");$("#skills").querySelectorAll("[data-skill]").forEach(b=>b.onclick=()=>{state.skills.splice(+b.dataset.skill,1);renderSkills();renderPaper();progress()})}
function section(t,b){return b?`<section class="cv-section"><h2>${t}</h2>${b}</section>`:""}
function renderPaper(){
 const d=Object.fromEntries(fields.map(id=>[id,$("#"+id).value]));
 const exp=state.experience.map(x=>`<div class="cv-entry"><div class="cv-entry-top"><strong>${esc(x.role||"Position")}</strong><span class="muted">${esc(x.start)}${x.end?" – "+esc(x.end):""}</span></div><span class="muted">${esc(x.company)}</span><p>${esc(x.description)}</p></div>`).join("");
 const edu=state.education.map(x=>`<div class="cv-entry"><div class="cv-entry-top"><strong>${esc(x.degree||"Qualification")}</strong><span class="muted">${esc(x.start)}${x.end?" – "+esc(x.end):""}</span></div><span class="muted">${esc(x.school)}</span><p>${esc(x.description)}</p></div>`).join("");
 const proj=state.project.map(x=>`<div class="cv-entry"><div class="cv-entry-top"><strong>${esc(x.name||"Project")}</strong><span class="muted">${esc(x.link)}</span></div><p>${esc(x.description)}</p></div>`).join("");
 const cert=state.cert.map(x=>`<div class="cv-entry"><div class="cv-entry-top"><strong>${esc(x.name||"Certification")}</strong><span class="muted">${esc(x.date)}</span></div><span class="muted">${esc(x.issuer)}</span></div>`).join("");
 const lang=state.language.map(x=>`<div class="cv-entry"><strong>${esc(x.name)}</strong> <span class="muted">— ${esc(x.level)}</span></div>`).join("");
 const skills=state.skills.map(s=>`<span class="cv-skill">${esc(s)}</span>`).join("");
 const extra=section("Interests",esc(d.interests))+section("Awards",esc(d.awards))+section("References",esc(d.references))+section("Additional Information",esc(d.custom));
 const header=`<header class="cv-header"><div class="cv-name">${esc(d.name||"Your Name")}</div><div class="cv-title">${esc(d.title||"Professional Title")}</div><div class="cv-contact">${[d.email,d.phone,d.location,d.website].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")}</div></header>`;
 let body=section("Profile",`<div class="cv-summary">${esc(d.summary||"Your professional summary will appear here.")}</div>`)+section("Experience",exp)+section("Education",edu)+section("Projects",proj)+section("Certifications",cert)+section("Languages",lang)+section("Skills",`<div class="cv-skills">${skills}</div>`)+extra;
 if(state.template==="modern") $("#paper").innerHTML=header+`<div class="side">${section("Skills",`<div class="cv-skills">${skills}</div>`)}${section("Languages",lang)}</div><div class="main">${section("Profile",`<div class="cv-summary">${esc(d.summary||"Your professional summary will appear here.")}</div>`)}${section("Experience",exp)}${section("Education",edu)}${section("Projects",proj)}${section("Certifications",cert)}${extra}</div>`;
 else $("#paper").innerHTML=header+body;
 $("#paper").className="paper "+state.template;
 renderSkills();
}
function progress(){let n=fields.filter(id=>$("#"+id).value.trim()).length+nz();let p=Math.round(n/(fields.length+6)*100);$("#progressText").textContent=p+"%";$("#progressBar").style.width=p+"%"}
function nz(){return (state.experience.length?1:0)+(state.education.length?1:0)+(state.skills.length?1:0)+(state.project.length?1:0)+(state.cert.length?1:0)+(state.language.length?1:0)}
function save(){localStorage.setItem("cvBuilder20",JSON.stringify(cvData()));toast("CV saved on this device.")}
function newCV(){if(confirm("Start a new CV? Your saved CV will be cleared.")){localStorage.removeItem("cvBuilder20");location.reload()}}
function toast(t){const x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2100)}
function showView(v){document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));$("#"+v+"View").classList.add("active");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.view===v))}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>showView(b.dataset.view));
$("#saveBtn").onclick=save;$("#newBtn").onclick=newCV;
function downloadPDF(){save();toast("PDF export opened. Choose “Save to PDF” in the print dialog.");setTimeout(()=>window.print(),180)}
function cvData(){return {fields:Object.fromEntries(fields.map(id=>[id,$("#"+id).value])),...state}}
function encodeShareData(){
 const json=JSON.stringify(cvData());
 const bytes=new TextEncoder().encode(json);
 let bin=""; for(const b of bytes) bin+=String.fromCharCode(b);
 return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeShareData(token){
 try{
  const b64=token.replace(/-/g,"+").replace(/_/g,"/");
  const bin=atob(b64); const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
 }catch(e){return null}
}
function shareCV(){
 const url=location.href.split("#")[0]+"#cv="+encodeShareData();
 $("#shareUrl").value=url;$("#sharePanel").hidden=false;
}
async function copyShare(){
 try{await navigator.clipboard.writeText($("#shareUrl").value);toast("Share link copied.");}
 catch(e){$("#shareUrl").select();document.execCommand("copy");toast("Share link copied.");}
}
function loadSharedCV(){
 const token=location.hash.startsWith("#cv=")?location.hash.slice(4):"";
 if(!token)return;
 const d=decodeShareData(token); if(!d)return;
 fields.forEach(id=>$("#"+id).value=d.fields?.[id]||"");
 Object.assign(state,{template:d.template||"classic",skills:d.skills||[],experience:d.experience||[],education:d.education||[],project:d.project||[],cert:d.cert||[],language:d.language||[]});
 $("#templateSelect").value=state.template;
 ["experience","education","project","cert","language"].forEach(renderList);renderPaper();progress();toast("Shared CV loaded.");
}
function exportWord(){
 const name=($("#name").value.trim()||"CV").replace(/[^\w\- ]+/g,"").trim()||"CV";
 const clone=$("#paper").cloneNode(true);
 clone.style.transform="none";clone.style.boxShadow="none";
 const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(name)} - CV</title><style>body{font-family:Arial,sans-serif;margin:40px;color:#172033} .paper{width:auto;min-height:0;box-shadow:none} .cv-header{border-bottom:2px solid #1769ff;padding-bottom:18px}.cv-name{font-size:30px;font-weight:bold}.cv-title{color:#1769ff;font-weight:bold}.cv-contact{margin-top:10px}.cv-section{margin-top:18px}.cv-section h2{font-size:12px;text-transform:uppercase;color:#1769ff}.cv-entry{margin-bottom:12px}.cv-entry-top{display:flex;justify-content:space-between}.muted{color:#697589;font-size:12px}.cv-summary,.cv-entry p{font-size:11px;line-height:1.5}.cv-skill{display:inline-block;background:#eef4ff;color:#1769ff;padding:4px 7px;margin:3px;border-radius:4px;font-size:10px}</style></head><body>${clone.innerHTML}</body></html>`;
 const blob=new Blob([html],{type:"application/msword"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+".doc";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast("Word document downloaded.");
}
$("#pdfBtn").onclick=downloadPDF;$("#previewPdf").onclick=downloadPDF;
$("#wordBtn").onclick=exportWord;$("#previewWord").onclick=exportWord;
$("#shareBtn").onclick=shareCV;$("#previewShare").onclick=shareCV;
$("#closeShare").onclick=()=>$("#sharePanel").hidden=true;$("#copyShare").onclick=copyShare;
$("#openShare").onclick=()=>window.open($("#shareUrl").value,"_blank");
window.addEventListener("keydown",e=>{if(e.key==="Escape")$("#sharePanel").hidden=true});

$("#templateSelect").onchange=e=>applyTemplate(e.target.value);$("#templateSearch").oninput=renderTemplateCards;
try{const d=JSON.parse(localStorage.getItem("cvBuilder20"));if(d){fields.forEach(id=>$("#"+id).value=d.fields?.[id]||"");Object.assign(state,{template:d.template||"classic",skills:d.skills||[],experience:d.experience||[],education:d.education||[],project:d.project||[],cert:d.cert||[],language:d.language||[]})}}catch(e){}
setupTemplates();$("#templateSelect").value=state.template;["experience","education","project","cert","language"].forEach(renderList);renderPaper();progress();loadSharedCV();
