(()=>{
const aba=document.querySelector('[data-tab="rotina"]');if(!aba)return;
const box=document.createElement("div");
box.style.cssText="background:#fff;color:#5a3d4a;border:1.5px solid #ffd1e1;border-radius:24px;padding:16px;margin:0 0 14px;text-align:center";
aba.prepend(box);
const chave=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const data=k=>new Date(k+"T12:00:00");
const br=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
const REG={"21":[21,7,"21 comprimidos + 7 dias de pausa"],"24":[24,4,"24 comprimidos + 4 dias de pausa"],"28":[1,0,"Todo dia, sem pausa (inclui cartela de 28)"]};
let mes=new Date(),editar=false;mes.setDate(1);mes.setHours(12,0,0,0);
const el=(tag,txt,pai,css)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(css)e.style.cssText=css;pai.append(e);return e};
const botao=(txt,pai,fn,css)=>{const b=el("button",txt,pai,css);b.type="button";b.onclick=fn;return b};
function fase(d,p){
  const [on,off]=REG[p.reg],n=Math.round((d-data(p.ini))/864e5);
  return n<0?"":n%(on+off)<on?"pilula":"pausa";
}
function marcar(k){const p=S.pilula;p.tomadas[k]?delete p.tomadas[k]:p.tomadas[k]=true;salvar();desenhar()}
function formulario(){
  const p=S.pilula||{};
  el("p","Me conta sobre a sua cartela:",box);
  const l1=el("label","Primeiro comprimido da cartela atual ",box,"display:block;margin:8px 0");
  const ini=el("input","",l1);ini.type="date";ini.value=p.ini||chave(new Date());
  const l2=el("label","Tipo de cartela ",box,"display:block;margin:8px 0");
  const reg=el("select","",l2,"max-width:100%");
  for(const k in REG)el("option",REG[k][2],reg).value=k;
  reg.value=p.reg||"21";
  const l=el("div","",box);l.className="linha";
  botao("Salvar",l,()=>{if(!ini.value)return;S.pilula={tomadas:p.tomadas||{},ini:ini.value,reg:reg.value};editar=false;mes=data(ini.value>chave(new Date())?ini.value:chave(new Date()));mes.setDate(1);salvar();desenhar()});
}
function desenhar(){
  box.replaceChildren();el("h2","Meu anticoncepcional 💊",box,"margin:0 0 8px");
  const p=S.pilula;if(!p||editar)return formulario();
  const hk=chave(new Date()),hoje=data(hk),f=fase(hoje,p),[on,off]=REG[p.reg];
  el("p",f==="pilula"?(p.tomadas[hk]?"Comprimido de hoje marcado 💗":"Hoje é dia de comprimido."):f==="pausa"?"Hoje é dia de pausa 🌷":"A cartela ainda vai começar.",box,"font-weight:700");
  if(f==="pilula"){const l=el("div","",box);l.className="linha";botao(p.tomadas[hk]?"Desfazer":"Tomei hoje ✓",l,()=>marcar(hk))}
  if(off&&f){
    const n=Math.round((hoje-data(p.ini))/864e5),prox=new Date(hoje);prox.setDate(prox.getDate()+(on+off-n%(on+off)));
    el("p",`Próxima cartela começa em ${br(prox)}.`,box);
  }
  const nav=el("div","",box);nav.className="linha";
  const anda=n=>()=>{mes.setMonth(mes.getMonth()+n);desenhar()};
  botao("‹",nav,anda(-1));el("b",mes.toLocaleDateString("pt-BR",{month:"long",year:"numeric"}),nav,"align-self:center");botao("›",nav,anda(1));
  const g=el("div","",box,"display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px");
  for(const s of "DSTQQSS")el("small",s,g);
  for(let i=0;i<mes.getDay();i++)el("span","",g);
  let previstos=0,tomados=0,faltas=0;
  const ult=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();
  for(let i=1;i<=ult;i++){
    const d=new Date(mes.getFullYear(),mes.getMonth(),i,12),k=chave(d),t=p.tomadas[k],fs=fase(d,p),falta=fs==="pilula"&&!t&&k<hk;
    if(fs==="pilula"&&k<=hk){previstos++;if(t)tomados++;if(falta)faltas++}
    const cor=t?"background:#c2185b;color:#fff;border:2px solid #c2185b":fs==="pausa"?"background:#ece2ff;color:#5a3d4a;border:2px solid #ece2ff":falta?"background:#fff;color:#5a3d4a;border:2px dashed #c2185b":fs?"background:#fff;color:#5a3d4a;border:2px solid #ffd1e1":"background:#fff;color:#8a7a82;border:2px solid transparent";
    const b=botao(t?i+"✓":String(i),g,()=>marcar(k),cor+";border-radius:12px;padding:8px 0;min-width:0"+(k===hk?";font-weight:800;text-decoration:underline":""));
    b.disabled=k>hk;b.setAttribute("aria-label",`dia ${i}: ${t?"tomado":fs==="pausa"?"pausa":falta?"sem marcar":"não marcado"}`);
  }
  el("p",`Neste mês: ${tomados} de ${previstos} comprimidos marcados até agora.`,box);
  el("small","Rosa forte: tomado · lilás: pausa · tracejado: sem marcar. Toque num dia para corrigir.",box,"display:block");
  if(faltas)el("p","Se esqueceu algum de verdade, veja na bula o que fazer ou pergunte a um farmacêutico ou ginecologista. Até confirmar, use camisinha.",box,"font-weight:700");
  const l=el("div","",box);l.className="linha";botao("Ajustar cartela",l,()=>{editar=true;desenhar()});
}
let visto="";
setInterval(()=>{if(pronto&&visto!==chave(new Date())){visto=chave(new Date());desenhar()}},500);
})();
