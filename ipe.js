(()=>{
const aba=document.querySelector('[data-tab="foco"]');if(!aba)return;
const box=document.createElement("div");
box.style.cssText="background:#fff;color:#5a3d4a;border:1.5px solid #ffd1e1;border-radius:24px;padding:16px;margin:0 0 14px;text-align:center";
box.innerHTML=`<h2 style="margin:0 0 8px">Meu ipê rosa 🌸</h2>
<svg viewBox="0 0 200 200" role="img" aria-label="Ipê rosa crescendo" style="width:100%;max-width:240px"></svg>
<div id="ipe-t" style="font-size:44px;font-weight:300" role="timer"></div>
<p id="ipe-msg" role="status"></p><div class="linha" id="ipe-b"></div><small id="ipe-n"></small>`;
aba.prepend(box);
const svg=box.querySelector("svg"),el=i=>box.querySelector("#ipe-"+i);
const faixa=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
function arvore(p){
  const h=15+85*faixa(p,0,.7),topo=170-h;
  let s=`<circle cx="100" cy="100" r="96" fill="#f3eaff"/><ellipse cx="100" cy="172" rx="62" ry="11" fill="#a9745b"/>
  <path d="M100 170Q96 ${170-h/2} 100 ${topo}" stroke="#8a5a44" stroke-width="${3+8*p}" fill="none" stroke-linecap="round"/>`;
  if(p<.35)s+=`<ellipse cx="91" cy="${topo}" rx="10" ry="5" fill="#8fcf7a" transform="rotate(25 91 ${topo})"/><ellipse cx="109" cy="${topo}" rx="10" ry="5" fill="#8fcf7a" transform="rotate(-25 109 ${topo})"/>`;
  const g=faixa(p,.25,.7);
  if(g)for(const [x,y] of [[-38,-8],[38,-12],[-22,-30],[24,-32]])s+=`<path d="M100 ${topo+22}l${x*g} ${(y-12)*g}" stroke="#8a5a44" stroke-width="${2+2*p}" stroke-linecap="round"/>`;
  const f=faixa(p,.5,1);
  if(f)[[62,80],[138,76],[78,56],[122,54],[100,44],[100,72],[80,88],[120,88]].forEach(([x,y],i)=>{
    const r=19*faixa(f,i/16,.5+i/16);if(r)s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${["#f78fb8","#ffaccb","#ee79a8"][i%3]}" opacity=".93"/>`;
  });
  if(p>=1)s+=[[60,166],[82,173],[128,168],[145,175]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#f78fb8"/>`).join("");
  svg.innerHTML=s;
}
const dados=()=>S.ipe||(S.ipe={n:0,fim:0,min:25,pausa:false});
let tela="";
function botao(txt,fn){const b=document.createElement("button");b.type="button";b.textContent=txt;b.onclick=fn;el("b").append(b)}
function comecar(min,pausa){Object.assign(dados(),{min,pausa,fim:Date.now()+min*6e4});el("msg").textContent=pausa?"Pausa! Estique o corpo e beba água ♡":"Seu ipê está crescendo…";salvar();tick()}
function tick(){
  if(!pronto)return;
  const d=dados();
  if(d.fim&&Date.now()>=d.fim){
    d.fim=0;if(!d.pausa)d.n++;
    el("msg").textContent=d.pausa?"Pausa concluída. Vamos plantar outro?":"Seu ipê floresceu! 🌸 Que orgulho!";
    salvar();
  }
  const resta=d.fim?Math.ceil((d.fim-Date.now())/1000):d.min*60;
  el("t").textContent=String(resta/60|0).padStart(2,"0")+":"+String(resta%60).padStart(2,"0");
  arvore(d.fim&&!d.pausa?1-resta/(d.min*60):d.n?1:0);
  el("n").textContent=`Ipês floridos no meu jardim: ${d.n}`;
  const agora=d.fim?"rodando":"parado";
  if(agora!==tela){
    tela=agora;el("b").replaceChildren();
    if(d.fim)botao("Parar",()=>{d.fim=0;el("msg").textContent="Tudo bem, você pode plantar de novo quando quiser ♡";salvar();tick()});
    else{[15,25,50].forEach(m=>botao(`Plantar ${m} min`,()=>comecar(m,false)));botao("Pausa 5 min",()=>comecar(5,true))}
  }
}
setInterval(tick,500);
})();
