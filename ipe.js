(()=>{
const aba=document.querySelector('[data-tab="foco"]');if(!aba)return;
// O timer antigo fica só escondido: agora existe um timer único, o do ipê.
const antigo=document.querySelector("#disco")?.closest(".card");if(antigo)antigo.hidden=true;
const sub=aba.querySelector(".greet p");if(sub)sub.textContent="Plante uma árvore e concentre-se com calma.";

// [id, nome, minutos de foco para liberar, cores da copa, enfeite]
const ARV=[
 ["ipe","Ipê rosa",0,["#f78fb8","#ffaccb","#ee79a8"],""],
 ["cereja","Cerejeira",30,["#ffd1e1","#ffe3ee","#ffbdd3"],"flor"],
 ["laco","Pé de lacinhos",60,["#ffc4d8","#ffdbe7","#ffb3cc"],"laco"],
 ["algodao","Algodão-doce",120,["#ffc8e4","#cfe6ff","#e9d8ff"],""],
 ["morango","Moranguinho",180,["#8fcf8a","#a9dc9f","#7dc27c"],"morango"],
 ["coracao","Pé de corações",300,["#ffe0ea","#ffd0df","#ffeef4"],"coracao"],
 ["glicinia","Glicínia lilás",420,["#c3adf2","#d8c8fa","#ae95e8"],"cacho"],
 ["rosa","Roseira",600,["#7fbf8b","#96cf9f","#6fb07c"],"rosa"],
 ["perola","Árvore de pérolas",780,["#f6c9da","#fbdde8","#efb6cd"],"perola"],
 ["margarida","Margaridas",960,["#a8d99a","#bfe5b0","#98cd8b"],"margarida"],
 ["lua","Lua e estrelas",1200,["#8f7fd1","#a797e0","#7d6cc0"],"estrela"]];
const arv=i=>ARV.find(a=>a[0]===i)||ARV[0];
const faixa=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const coracao=(x,y,c)=>`<path d="M${x} ${y+6}c-13-8-7-17 0-10c7-7 13 2 0 10z" fill="${c}"/>`;
const flor=(x,y,c,m)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-4}" rx="2.6" ry="4.4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join("")+`<circle cx="${x}" cy="${y}" r="2.2" fill="${m}"/>`;
const ENF={
 flor:(x,y)=>flor(x,y,"#f584ae","#fff3b0"),
 margarida:(x,y)=>flor(x,y,"#fff","#ffcf4d"),
 coracao:(x,y)=>coracao(x,y,"#ee5f8f"),
 laco:(x,y)=>`<path d="M${x} ${y}l-10-6v12zM${x} ${y}l10-6v12zM${x} ${y}l-5 11M${x} ${y}l5 11" fill="#e8467f" stroke="#e8467f" stroke-width="2" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="3" fill="#c92f66"/>`,
 morango:(x,y)=>`<path d="M${x-6} ${y-3}q6-4 12 0q0 8-6 12q-6-4-6-12z" fill="#ef4f6b"/><path d="M${x-5} ${y-4}h10l-5 4z" fill="#3f8f50"/><circle cx="${x}" cy="${y+3}" r="1" fill="#fff3b0"/>`,
 cacho:(x,y)=>[0,1,2,3].map(i=>`<circle cx="${x}" cy="${y+10+i*7}" r="${5-i}" fill="${i%2?"#c3adf2":"#9c80df"}"/>`).join(""),
 rosa:(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="#f26d9b"/><path d="M${x-3} ${y}a3 3 0 1 1 3 3" stroke="#fff0f5" stroke-width="1.5" fill="none"/>`,
 perola:(x,y)=>[-7,0,7].map((d,i)=>`<circle cx="${x+d}" cy="${y+(i==1?3:0)}" r="3.6" fill="#fff" stroke="#e3a9c0"/>`).join(""),
 estrela:(x,y)=>`<path d="M${x} ${y-7}l2 5h5l-4 3.5l1.5 5.500l-4.500-3l-4.500 3l1.500-5.500l-4-3.500h5z" fill="#ffe58a"/>`};
const COPA=[[62,80],[138,76],[78,56],[122,54],[100,44],[100,72],[80,88],[120,88]];
function desenho(id,p){
  const [,,,cor,enf]=arv(id),h=15+85*faixa(p,0,.7),topo=170-h,f=faixa(p,.5,1),g=faixa(p,.25,.7);
  let s=`<circle cx="100" cy="100" r="96" fill="#f3eaff"/><ellipse cx="100" cy="172" rx="62" ry="11" fill="#a9745b"/><path d="M100 170Q96 ${170-h/2} 100 ${topo}" stroke="#8a5a44" stroke-width="${3+8*p}" fill="none" stroke-linecap="round"/>`;
  if(p<.35)s+=[[91,25],[109,-25]].map(([x,r])=>`<ellipse cx="${x}" cy="${topo}" rx="10" ry="5" fill="#8fcf7a" transform="rotate(${r} ${x} ${topo})"/>`).join("");
  if(g)for(const [x,y] of [[-38,-8],[38,-12],[-22,-30],[24,-32]])s+=`<path d="M100 ${topo+22}l${x*g} ${(y-12)*g}" stroke="#8a5a44" stroke-width="${2+2*p}" stroke-linecap="round"/>`;
  if(f){
    COPA.forEach(([x,y],i)=>{const r=19*faixa(f,i/16,.5+i/16);if(r)s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${cor[i%3]}"/>`});
    if(enf&&f>.7)s+=COPA.map(([x,y])=>ENF[enf](x,y)).join("");
  }
  if(p>=1&&!enf)s+=[[60,166],[82,173],[128,168],[145,175]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${cor[0]}"/>`).join("");
  return s;
}
const mini=(id,t)=>`<svg viewBox="0 0 200 200" width="${t}" height="${t}" aria-hidden="true">${desenho(id,1)}</svg>`;

const box=document.createElement("div");
box.innerHTML=`<style>
.ipe-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.ipe-g button{background:var(--pink-soft);color:var(--ink);border:2px solid transparent;border-radius:18px;padding:8px 4px;font:700 .74rem "Nunito",sans-serif;cursor:pointer}
.ipe-g button[aria-pressed=true]{border-color:var(--pink-dark)}
.ipe-g button:disabled{cursor:default;opacity:.65}.ipe-g button:disabled svg{filter:grayscale(1)}
.ipe-g small{display:block;font-weight:600}
#ipe-jardim{background:var(--mint);border-bottom:10px solid #b98466;border-radius:20px;padding:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:2px;min-height:80px;align-items:center;max-height:320px;overflow:auto}
</style>
<div class="card" style="text-align:center">
 <svg id="ipe-arvore" viewBox="0 0 200 200" role="img" aria-label="Árvore crescendo" style="width:100%;max-width:240px"></svg>
 <div id="ipe-t" style="font-size:48px;font-weight:300" role="timer"></div>
 <p id="ipe-msg" role="status"></p><div class="linha" id="ipe-b"></div>
</div>
<div class="card" style="text-align:center">
 <b>Meu jardim 🌷</b><div class="linha" id="ipe-per"></div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0"><button class="icon-x" id="ipe-ant" aria-label="Anterior">‹</button><b id="ipe-data"></b><button class="icon-x" id="ipe-prox" aria-label="Próximo">›</button></div>
 <div id="ipe-jardim"></div><p id="ipe-total"></p><div id="ipe-graf"></div><small id="ipe-nota"></small>
</div>
<div class="card"><b>Minhas árvores 🎀</b><p id="ipe-falta" style="margin:4px 0"></p><div class="ipe-g" id="ipe-lista"></div></div>`;
aba.append(box);
const el=i=>box.querySelector("#ipe-"+i);

const dados=()=>{const d=S.ipe||(S.ipe={n:0,fim:0,min:25,pausa:false});d.log||(d.log=[]);d.esp||(d.esp="ipe");return d};
// Ipês plantados antes desta versão não têm data: cada um vale 15 min (o menor tempo que existia).
const antigos=()=>Math.max(0,dados().n-dados().log.length);
const totalMin=()=>antigos()*15+dados().log.reduce((s,x)=>s+x.m,0);
const tempo=m=>m<60?`${m} min`:`${m/60|0} h${m%60?` ${m%60} min`:""}`;
let per="semana",desl=0,chaveB="",chaveJ="",chaveT="";

function periodo(){
  const h=new Date(),a=h.getFullYear(),m=h.getMonth(),d=h.getDate();
  const curto=x=>x.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
  if(per==="dia"){const i=new Date(a,m,d+desl);return {i,f:new Date(a,m,d+desl+1),n:24,pos:x=>x.getHours(),r:k=>k%6?"":k+"h",titulo:curto(i)}}
  if(per==="semana"){const b=d-h.getDay()+desl*7,i=new Date(a,m,b);return {i,f:new Date(a,m,b+7),n:7,pos:x=>x.getDay(),r:k=>"DSTQQSS"[k],titulo:`${curto(i)} a ${curto(new Date(a,m,b+6))}`}}
  if(per==="mês"){const i=new Date(a,m+desl,1),f=new Date(a,m+desl+1,1);return {i,f,n:new Date(a,m+desl+1,0).getDate(),pos:x=>x.getDate()-1,r:k=>k%7?"":k+1,titulo:i.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}}
  return {i:new Date(a+desl,0,1),f:new Date(a+desl+1,0,1),n:12,pos:x=>x.getMonth(),r:k=>"JFMAMJJASOND"[k],titulo:String(a+desl)};
}
function jardim(){
  const p=periodo(),lista=dados().log.filter(x=>x.t>=+p.i&&x.t<+p.f),v=Array(p.n).fill(0);
  lista.forEach(x=>v[p.pos(new Date(x.t))]+=x.m);
  const max=Math.max(...v,1),soma=v.reduce((s,x)=>s+x,0),l=300/p.n;
  el("data").textContent=p.titulo;el("prox").disabled=desl>=0;
  el("jardim").innerHTML=lista.map(x=>mini(x.a,lista.length>30?36:56)).join("")||"<span>Nenhuma árvore neste período. Tudo bem ♡</span>";
  el("total").textContent=`Tempo de foco: ${tempo(soma)} · ${lista.length} ${lista.length===1?"árvore":"árvores"}`;
  el("graf").innerHTML=soma?`<svg viewBox="0 0 300 116" style="width:100%" role="img" aria-label="Gráfico do tempo de foco, maior barra ${tempo(max)}">`+v.map((x,k)=>`<rect x="${k*l+l*.15}" y="${100-90*x/max}" width="${l*.7}" height="${90*x/max}" rx="${Math.min(4,l*.3)}" fill="var(--pink)"><title>${tempo(x)}</title></rect><text x="${k*l+l/2}" y="113" font-size="9" text-anchor="middle" fill="var(--soft)">${p.r(k)}</text>`).join("")+`</svg><small>Maior barra: ${tempo(max)}</small>`:"";
  el("nota").textContent=antigos()?` Você também tem ${antigos()} ipê(s) de antes, sem data.`:"";
}
function colecao(){
  const d=dados(),tot=totalMin(),prox=ARV.find(a=>a[2]>tot);
  el("falta").textContent=`Foco acumulado: ${tempo(tot)}. `+(prox?`Faltam ${tempo(prox[2]-tot)} para ${prox[1]}.`:"Você liberou todas ♡");
  el("lista").innerHTML=ARV.map(([i,n,m])=>`<button type="button" data-a="${i}" aria-pressed="${d.esp===i}" ${tot<m?"disabled":""}>${mini(i,64)}<br>${n}<small>${tot<m?"libera com "+tempo(m):d.esp===i?"escolhida":"liberada"}</small></button>`).join("");
}
function botao(onde,txt,fn,on){const b=document.createElement("button");b.type="button";b.textContent=txt;b.onclick=fn;if(on!==undefined)b.setAttribute("aria-pressed",on);el(onde).append(b)}
function comecar(min,pausa){if(!pronto)return;const d=dados();Object.assign(d,{min,pausa,fim:Date.now()+min*6e4,atual:d.esp});el("msg").textContent=pausa?"Pausa! Estique o corpo e beba água ♡":"Sua árvore está crescendo…";salvar();tick()}
function tick(){
  if(!pronto)return;
  const d=dados();
  if(d.fim&&Date.now()>=d.fim){
    if(!d.pausa){d.n++;d.log.push({t:d.fim,m:d.min,a:d.atual||"ipe"})}
    d.fim=0;
    const txt=d.pausa?"Pausa concluída. Vamos plantar outra?":"Sua árvore floresceu! 🌸 Que orgulho!";
    el("msg").textContent=txt;salvar();notificar(txt);
  }
  const resta=d.fim?Math.ceil((d.fim-Date.now())/1000):d.min*60;
  el("t").textContent=String(resta/60|0).padStart(2,"0")+":"+String(resta%60).padStart(2,"0");
  const especie=d.fim&&!d.pausa?d.atual:d.esp,cresc=d.fim&&!d.pausa?1-resta/(d.min*60):1;
  const ct=especie+cresc.toFixed(3);
  if(ct!==chaveT){chaveT=ct;el("arvore").innerHTML=desenho(especie,cresc)}
  const cb=d.fim?"rodando":"parado";
  if(cb!==chaveB){
    chaveB=cb;el("b").replaceChildren();
    if(d.fim)botao("b","Parar",()=>{d.fim=0;el("msg").textContent="Tudo bem, você pode plantar de novo quando quiser ♡";salvar();tick()});
    else{[5,10,15,25,50].forEach(m=>botao("b",`Plantar ${m} min`,()=>comecar(m,false)));botao("b","Pausa 5 min",()=>comecar(5,true))}
  }
  const cj=[per,desl,d.log.length,d.n,d.esp,dia()].join();
  if(cj!==chaveJ){
    chaveJ=cj;el("per").replaceChildren();
    ["dia","semana","mês","ano"].forEach(x=>botao("per",x[0].toUpperCase()+x.slice(1),()=>{per=x;desl=0;tick()},per===x));
    jardim();colecao();
  }
}
el("ant").onclick=()=>{desl--;tick()};
el("prox").onclick=()=>{if(desl<0)desl++;tick()};
el("lista").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled||!pronto)return;dados().esp=b.dataset.a;salvar();tick()};
setInterval(tick,500);
})();
