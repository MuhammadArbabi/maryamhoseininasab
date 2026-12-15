(function(){
const S=window.SITE, $=id=>document.getElementById(id);
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const subj=id=>S.subjects.find(s=>s.id===id)||{name:"",color:"#14213d"};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

$("t-name").textContent=S.teacher;
$("a-name").textContent=S.teacher;
$("a-school").textContent=S.school+"، "+S.className;
$("f-left").textContent=S.className+" · "+S.school+" · "+S.teacher;

let active="all";

function renderFilters(){
  const used=S.subjects.filter(s=>S.games.some(g=>g.subject===s.id));
  const all=[{id:"all",name:"همه",n:S.games.length},...used.map(s=>({id:s.id,name:s.name,color:s.color,n:S.games.filter(g=>g.subject===s.id).length}))];
  $("filters").innerHTML=all.map(f=>`<button class="chip" data-f="${f.id}" aria-pressed="${f.id===active}" ${f.color?`style="--c:${f.color}"`:""}>${f.color?'<span class="dot"></span>':""}${esc(f.name)}<span class="n">${fa(f.n)}</span></button>`).join("");
  $("filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{active=b.dataset.f;renderFilters();renderGames()});
}

function renderGames(){
  const list=S.games.filter(g=>active==="all"||g.subject===active);
  $("games-count").textContent=fa(S.games.length)+" مورد آماده است";
  if(!list.length){$("grid").innerHTML='<div class="empty"><b>هنوز چیزی اینجا نیست</b>به‌زودی بازی‌های تازه اضافه می‌شود.</div>';return}
  $("grid").innerHTML=list.map(g=>{const s=subj(g.subject);return `
  <article class="game" style="--c:${s.color}">
    <div class="sub">${esc(s.name)} · ${esc(g.lesson)}</div>
    <h3>${esc(g.title)}</h3>
    <p>${esc(g.desc)}</p>
    <div class="meta"><div><span>${esc(g.kind)}</span><span>${fa(g.count)} پرسش</span></div>
    <a class="play stretch" href="play.html?g=${encodeURIComponent(g.id)}" aria-label="شروع ${esc(g.title)}">شروع</a></div>
  </article>`}).join("");
}

function renderVideos(){
  if(!S.videos.length){
    $("vgrid").innerHTML='<div class="empty" style="grid-column:1/-1"><b>ویدئوهای آموزشی به‌زودی اضافه می‌شود</b>اینجا می‌توانی توضیح درس‌ها را تماشا کنی.</div>';return}
  $("vgrid").innerHTML=S.videos.map(v=>{const s=subj(v.subject);return `
  <article class="game" style="--c:${s.color}">
    <div class="sub">${esc(s.name)}</div><h3>${esc(v.title)}</h3>
    <video controls preload="none" style="width:100%;border-radius:12px" src="${esc(v.url)}"></video>
    <div class="meta"><span>${esc(v.duration||"")}</span></div></article>`}).join("");
}
renderFilters();renderGames();renderVideos();
})();
