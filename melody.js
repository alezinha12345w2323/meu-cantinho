// Falas e curiosidades extras + respostas ao que você escreve. Carregar depois de curiosidades.js.
(()=>{
const form=document.querySelector("#bicho form");if(!form)return;
const campo=form.querySelector("input"),original=form.onsubmit;
const q=s=>s.trim().split("\n");
const limpa=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");

// 12 × 14 × 10 = 1680 falas diferentes (falas originais, no jeitinho dela)
const A=q(`Ai, que bom te ver!
Hihi!
Sabe de uma coisa?
Estava pensando em você.
Ufa, você chegou!
Olha só quem veio!
Com licencinha…
Psiu!
Que momento fofinho!
Ajeitei meu capuz e tudo.
Guardei um lugarzinho pra você.
Mamãe sempre diz para ser gentil.`);
const B=q(`Você merece um dia macio.
Um passinho já é um passo.
Seu jeito é especial pra mim.
Dá pra ir com calma.
Gentileza também vale com você.
Gosto muito da sua companhia.
Tudo bem não saber ainda.
Descansar também faz parte.
Você pode recomeçar quando quiser.
Coisas pequenas também contam.
Seu cantinho está uma graça.
Hoje não precisa ser perfeito.
Pedir ajuda é muito corajoso.
Adoro ouvir suas ideias.`);
const C=q(`🎀
♡
🌷
🍰
✨
Quer conversar?
Vamos beber uma aguinha? 💧
Me conta uma coisa boa?
Fico aqui do ladinho.
Que tal uma música suave? 🎵`);

const T={
melody:["melody|sanrio|kuromi|piano|flat|mari land",q(`Eu apareci pela primeira vez em 1975.
Meu primeiro visual foi inspirado na Chapeuzinho Vermelho.
Meu aniversário é 18 de janeiro.
Meu irmãozinho se chama Rhythm.
Minha comida favorita é bolo de amêndoas.
A My Sweet Piano é uma ovelhinha e minha grande amiga.
Flat é um ratinho amigo meu.
O anime “Onegai My Melody” estreou no Japão em 2005.`)],
espaco:["espaco|planeta|estrela|lua|sol\\b|astronom|universo",q(`Um dia em Vênus dura mais que um ano em Vênus.
A luz do Sol leva uns 8 minutos para chegar até nós.
A Lua se afasta da Terra cerca de 4 cm por ano.
Júpiter é o maior planeta do Sistema Solar.
Saturno é menos denso que a água.
As pegadas na Lua podem durar muito tempo, porque lá não há vento.
Marte tem o Monte Olimpo, um vulcão gigantesco.
Netuno leva cerca de 165 anos para dar uma volta no Sol.`)],
natureza:["flor|planta|arvore|jardim|natureza|floresta",q(`O ipê costuma florir quando perde as folhas, na estação seca.
Girassóis jovens acompanham o Sol durante o dia.
O bambu é uma gramínea.
A vitória-régia é uma planta da Amazônia.
Árvores trocam recursos com ajuda de fungos nas raízes.
A baunilha vem de uma orquídea.
O figo guarda suas flores do lado de dentro.
O pau-brasil deu nome ao nosso país.`)],
doces:["doce|bolo|chocolate|fruta|cozinh|receita",q(`O chocolate vem das sementes do cacau.
O mel pode durar muitíssimo se bem fechado.
Botanicamente, a banana é uma baga e o morango não.
A amêndoa é parente do pêssego.
O brigadeiro ganhou esse nome numa campanha do brigadeiro Eduardo Gomes, nos anos 1940.
O pão cresce por causa do gás liberado pelo fermento.
A maçã boia porque tem bastante ar dentro.`)],
musica:["musica|cantar|cancao|violao|tecla|banda|show",q(`O piano é um instrumento de cordas percutidas.
Um piano comum tem 88 teclas.
Chiquinha Gonzaga foi pioneira como maestrina no Brasil.
Beethoven seguiu compondo mesmo com surdez avançada.
O berimbau é um instrumento muito ligado à capoeira.
A bossa nova surgiu no Brasil no fim dos anos 1950.`)],
japao:["japao|japones|toquio|kawaii",q(`O Japão é formado por milhares de ilhas.
Hiragana e katakana são dois conjuntos de sílabas do japonês.
Hanami é o costume de apreciar as flores de cerejeira.
O maneki-neko é o gatinho da sorte que acena.
O Monte Fuji é o ponto mais alto do Japão.
Washi é o papel tradicional japonês.`)],
livros:["livro|leitura|lendo|historia|poesia",q(`Machado de Assis foi o primeiro presidente da Academia Brasileira de Letras.
Clarice Lispector nasceu na Ucrânia e cresceu no Brasil.
Monteiro Lobato criou o Sítio do Picapau Amarelo.
Carolina Maria de Jesus escreveu “Quarto de Despejo”.
“O Menino Maluquinho” é de Ziraldo.
Mary Shelley publicou “Frankenstein” em 1818.`)]
};
// assuntos que já existiam no app
const ANTIGOS={anim:"anima|desenho animado|filme",des:"desenh|pintar|pintura|arte",bich:"animal|bicho|gato|cachorro|coelho|peixe|passaro",psi:"psicolog|memoria|cerebro|emoc",tea:"autis|sensorial|tea\\b"};
for(const [k,r] of Object.entries(ANTIGOS))T[k]=[r,PAPOS[k]];

const frase=()=>`${proxima("A",A)} ${proxima("B",B)} ${proxima("C",C)}`;
const acha=t=>Object.keys(T).find(k=>new RegExp("\\b("+T[k][0]+")").test(t));
let ultimoTema="";
const fato=k=>{ultimoTema=k;return "💡 "+proxima("m"+k,T[k][1])};
const diz=f=>reagir("feliz",f,"💗","pula");
// se houver qualquer sinal de que não está bem, quem responde é o código que já existia (com o apoio)
const DELICADO=/suicid|matar|morr|cortar|machuc|minha vida|viver|sumir|triste|chor|sozinh|ansi|medo|nervos|preocup|cansad|exaust|raiva|irritad|crise|sobrecarr|sobrecarga|mal\b|dor\b|pior|odeio|nao aguento/;

form.onsubmit=e=>{
  const texto=campo.value.trim(),t=limpa(texto);
  if(!texto||!pronto||DELICADO.test(t))return original.call(form,e);
  let r="",m;
  if(m=texto.match(/(?:^|\s)(?<!não )(?:eu )?(?:amo|adoro|gosto muito d[eoa]|gosto d[eoa]|minha? \S+ favorit[oa] é)\s+([^.!?,]{2,40})/i)){
    if(!/\bn[aã]o\b/i.test(texto.slice(0,m.index+1))){
      S.gostos=[...new Set([...(S.gostos||[]),m[1].trim()])].slice(-20);salvar();
      const k=acha(t);r=`Anotei: você gosta de ${m[1].trim()} ♡`+(k?" "+fato(k):" Me conta por quê?");
    }
  }else if(/o que eu gosto|lembra de mim|meus gostos/.test(t))r=S.gostos?.length?`Você me contou que gosta de: ${S.gostos.join(", ")} ♡`:"Ainda não sei. Escreve “eu gosto de…” pra mim?";
  else if(/^(mais|outra|outro|conta mais)\b/.test(t)&&ultimoTema)r=fato(ultimoTema);
  else if(/curiosidade|me conta (algo|uma coisa)/.test(t))r=fato(acha(t)||proxima("temas",Object.keys(T)));
  else if(/^(oi+|ola|bom dia|boa tarde|boa noite)\b/.test(t))r=frase();
  else if(/obrigad/.test(t))r="De nada! Fazer companhia é uma alegria ♡";
  else if(/quem e voce|seu nome/.test(t))r="Eu sou a coelhinha do seu cantinho, no jeitinho da My Melody 🎀";
  else{const k=acha(t);if(k)r=fato(k)}
  if(!r)return original.call(form,e);
  e.preventDefault();campo.value="";diz(r);
};

const papo=document.querySelector("#bi-papo"),antesPapo=papo.onclick;let n=0;
papo.onclick=e=>{const g=S.gostos,i=n++%3;
  if(i===0)return antesPapo.call(papo,e);
  diz(i===2&&g?.length?`Lembrei que você gosta de ${proxima("g"+g.join(),g)}! Quer falar disso? ♡`:frase());
};
const curio=document.querySelector("#bi-curio"),antesCurio=curio.onclick;let v=0;
curio.onclick=e=>v++%2?antesCurio.call(curio,e):diz(fato(proxima("temas",Object.keys(T))));

// Animais: nome|curiosidade|onde vive|o que come (100 bichos x 4 = 400 falas)
const BICHOS={"um mamífero":`o leão|o macho costuma ter juba|savanas da África|carne
o tigre|nada muito bem|florestas da Ásia|carne
a onça-pintada|tem uma mordida fortíssima|matas das Américas|carne
o guepardo|é um velocista|savanas africanas|carne
o leopardo|costuma levar a caça para árvores|África e Ásia|carne
a jaguatirica|é mais ativa à noite|matas das Américas|pequenos animais
o lobo-cinzento|vive em família|regiões do hemisfério norte|carne
o lobo-guará|tem pernas bem longas|o Cerrado|frutas e pequenos animais
a raposa-vermelha|salta para pegar presas|vários continentes|um pouco de tudo
o urso-polar|é ótimo nadador|o Ártico|principalmente focas
o panda-gigante|segura o bambu com um “falso polegar”|montanhas da China|principalmente bambu
o panda-vermelho|usa a cauda para se aquecer|o Himalaia|principalmente bambu
o elefante-africano|tem orelhas enormes que ajudam a refrescar|a África|plantas
a girafa|é o animal mais alto em terra|savanas africanas|folhas
a zebra|tem listras únicas|a África|capim
o hipopótamo|passa muito tempo na água|rios africanos|principalmente capim
o rinoceronte-branco|tem a boca larga|a África|capim
o camelo|fecha as narinas contra a areia|desertos da Ásia|plantas
a lhama|é usada há séculos para carga|os Andes|plantas
o canguru|se move aos saltos|a Austrália|plantas
o coala|dorme muitas horas|a Austrália|folhas de eucalipto
o ornitorrinco|bota ovos|a Austrália|pequenos animais aquáticos
a preguiça|se move bem devagar|florestas tropicais|folhas
o tamanduá-bandeira|não tem dentes|o Cerrado e outras áreas|formigas e cupins
o tatu|cava tocas|as Américas|insetos e outros alimentos
a capivara|é o maior roedor do mundo|a América do Sul|plantas
a anta|usa o focinho para pegar folhas|matas sul-americanas|folhas e frutos
o mico-leão-dourado|tem uma juba alaranjada|a Mata Atlântica|frutas e insetos
o macaco-prego|usa pedras como ferramenta|a América do Sul|um pouco de tudo
o bugio|tem um ronco potente|matas das Américas|folhas e frutos
o gorila|constrói ninhos para dormir|a África|principalmente plantas
o chimpanzé|usa gravetos como ferramenta|a África|frutas e outros alimentos
o orangotango|passa muito tempo nas árvores|Bornéu e Sumatra|principalmente frutas
o morcego|voa de verdade|quase o mundo todo|frutas, insetos e mais, conforme a espécie
a lontra|brinca bastante|rios e costas|peixes e outros animais
o boto-cor-de-rosa|tem o pescoço flexível|rios da Amazônia|peixes
a baleia-azul|é o maior animal conhecido|os oceanos|principalmente krill
a orca|vive em grupos familiares|oceanos do mundo|peixes e outros animais
o peixe-boi|é um nadador tranquilo|águas quentes|plantas aquáticas
a foca|tem gordura que isola do frio|principalmente mares frios|peixes
o coelho|tem dentes que sempre crescem|vários continentes|plantas
o esquilo|usa a cauda para se equilibrar|muitas florestas|sementes e frutos
o ouriço|se enrola em bola|Europa, Ásia e África|principalmente insetos`,
"uma ave":`a arara-azul|tem um bico muito forte|o Brasil e vizinhos|cocos de palmeiras
o tucano|tem um bico grande e leve|matas das Américas|principalmente frutas
o beija-flor|voa até para trás|as Américas|néctar e insetos
a coruja-buraqueira|faz toca no chão|campos das Américas|insetos e pequenos animais
o joão-de-barro|constrói casa de barro|a América do Sul|insetos
o sabiá-laranjeira|é ave-símbolo do Brasil|a América do Sul|frutas e insetos
a ema|corre muito e não voa|a América do Sul|plantas e insetos
o avestruz|é a maior ave viva|a África|principalmente plantas
o pinguim-imperador|o pai aquece o ovo nos pés|a Antártida|peixes e krill
o flamingo|costuma descansar numa perna só|lagoas rasas|algas e pequenos crustáceos
o pavão|o macho tem cauda vistosa|o sul da Ásia|um pouco de tudo
o cisne|tem pescoço longo|lagos e rios|plantas aquáticas
o falcão-peregrino|mergulha em altíssima velocidade|quase o mundo todo|outras aves
o pelicano|tem uma bolsa no bico|águas costeiras e lagos|peixes
o pica-pau|martela troncos|florestas de muitos lugares|insetos
o quero-quero|defende o ninho com coragem|campos sul-americanos|insetos
a seriema|tem um canto muito alto|o Cerrado|insetos e pequenos animais
o papagaio-verdadeiro|imita sons|o Brasil e vizinhos|frutas e sementes`,
"um réptil":`a tartaruga-verde|volta a praias de desova|mares quentes|principalmente algas, quando adulta
o jabuti|tem casco alto|a América do Sul|plantas e frutas
o jacaré-do-pantanal|toma sol para se aquecer|o Pantanal|principalmente peixes
o dragão-de-komodo|é o maior lagarto vivo|ilhas da Indonésia|carne
o camaleão|move os olhos separadamente|principalmente África e Madagascar|insetos
a iguana-verde|nada bem|as Américas tropicais|plantas
a lagartixa|sobe em paredes|muitas regiões quentes|insetos
o teiú|é um lagarto bem grande|a América do Sul|um pouco de tudo
a jiboia|não é peçonhenta|as Américas|pequenos animais`,
"um anfíbio":`o axolote|regenera partes do corpo|lagos do México|pequenos animais
o sapo-cururu|sai muito à noite|as Américas|insetos e outros bichos
a perereca|tem dedos aderentes|muitos lugares úmidos|insetos
a salamandra-gigante-da-china|é um dos maiores anfíbios|rios da China|peixes e crustáceos`,
"um peixe":`o peixe-palhaço|convive com anêmonas|recifes do Indo-Pacífico|pequenos organismos
o cavalo-marinho|o macho carrega os filhotes|mares rasos|minúsculos crustáceos
o tubarão-baleia|é o maior peixe|mares quentes|plâncton
o pirarucu|sobe para respirar ar|a Amazônia|principalmente peixes
o poraquê|produz choques|a Amazônia|peixes
o dourado|salta nas correntezas|rios sul-americanos|peixes
a arraia-manta|tem “asas” enormes|mares quentes|plâncton
o peixe-lua|tem um corpo arredondado|oceanos|águas-vivas e outros`,
"um invertebrado":`o polvo|tem três corações|os oceanos|caranguejos e moluscos
a lula|nada com jatos de água|os oceanos|peixes e crustáceos
a água-viva|não tem cérebro|os mares|plâncton e pequenos animais
a estrela-do-mar|pode regenerar braços|os mares|moluscos e outros
o caranguejo-eremita|mora em conchas vazias|praias e mares|restos e algas
a abelha|dança para indicar flores|quase o mundo todo|néctar e pólen
a formiga-cortadeira|cultiva fungos|as Américas|o fungo que cultiva
a borboleta-monarca|faz longas migrações|principalmente as Américas|néctar, quando adulta
a joaninha|tem cores que avisam predadores|muitos lugares|muitas vezes pulgões
o vaga-lume|produz luz|áreas úmidas|caramujos e lesmas, quando larva
a libélula|consegue pairar no ar|perto da água|insetos
o louva-a-deus|gira bem a cabeça|regiões quentes e temperadas|insetos
o bicho-pau|parece um graveto|matas|folhas
o caracol|carrega a própria concha|lugares úmidos|principalmente plantas
a minhoca|respira pela pele|o solo|matéria orgânica
o grilo|canta esfregando as asas|muitos lugares|plantas e outros alimentos
o camarão-mantis|enxerga com muitos receptores de cor|mares quentes|pequenos animais
a aranha-caranguejeira|tem o corpo peludo|regiões quentes|insetos e pequenos animais`};
const animais=[],porNome={};
for(const [classe,bloco] of Object.entries(BICHOS))for(const linha of bloco.split("\n")){
  const [nome,cur,onde,come]=linha.split("|"),N=nome[0].toUpperCase()+nome.slice(1);
  const f=[`${N}: ${cur}.`,`Onde vive ${nome}? A resposta é: ${onde}.`,`O que ${nome} come? ${come[0].toUpperCase()+come.slice(1)}.`,`${N} é ${classe}.`];
  animais.push(...f);porNome[limpa(nome.replace(/^[oa] /,""))]=f;
}
T.bich[1]=[...T.bich[1],...animais];

const SAL=`macarrão à bolonhesa,escondidinho de carne seca,escondidinho de frango,estrogonofe de frango,estrogonofe de carne,estrogonofe de cogumelos,panqueca de carne,panqueca de frango com catupiry,lasanha à bolonhesa,lasanha de frango,lasanha de berinjela,nhoque de batata,nhoque de mandioquinha,macarrão alho e óleo com brócolis,macarrão carbonara,macarrão ao pesto,macarrão de panela de pressão,macarronada de forno,penne ao molho rosé,talharim com frango e creme,yakisoba caseiro,arroz de forno,arroz carreteiro,arroz à grega,arroz biro-biro,arroz com lentilha,risoto de frango,risoto de queijo,risoto de abóbora,risoto de tomate,galinhada,baião de dois,feijão tropeiro,tutu de feijão,virado à paulista,frango com quiabo,frango com açafrão,frango com creme de milho,frango à parmegiana,bife à parmegiana,bife à rolê,bife acebolado com purê,carne de panela com batata,carne louca,picadinho carioca,vaca atolada,costelinha com mandioca,lombo assado,linguiça acebolada com mandioca,almôndegas ao sugo,bolo de carne recheado,kibe de forno,fricassê de frango,salpicão,empadão de frango,torta de liquidificador de sardinha,torta de legumes,quiche de alho-poró,quiche de queijo,omelete de forno,tortilha de batata,suflê de queijo,batata recheada,batata rosti,purê de abóbora com carne seca,abobrinha recheada,berinjela à parmegiana,chuchu gratinado,couve-flor gratinada,brócolis ao alho,legumes assados com ervas,farofa de banana,farofa de cenoura,cuscuz paulista,cuscuz nordestino recheado,tapioca de frango,crepioca,pão de queijo,pastel de forno,esfiha caseira,enroladinho de salsicha,coxinha de frigideira,bolinho de arroz,bolinho de mandioca,dadinho de tapioca,caldo verde,caldo de mandioca,caldo de feijão,sopa de legumes com macarrão,canja de galinha,creme de abóbora,creme de milho,moqueca de peixe,peixe assado com batatas,bobó de frango,bobó de camarão,strogonoff de grão-de-bico,hambúrguer caseiro,cachorro-quente de forno,pizza de frigideira,calzone,wrap de frango,sanduíche natural,salada de macarrão,salada de grão-de-bico,maionese de batata,polenta com molho,angu à baiana,quibebe,vatapá simples,escondidinho de calabresa,macarrão com linguiça e tomate,arroz cremoso de forno,sobrecoxa assada com batata,torta de frango de liquidificador,nhoque ao sugo`;
const DOCE=`bolo de cenoura com chocolate,bolo de fubá,bolo de laranja,bolo de limão,bolo de milho,bolo de banana,bolo de maçã com canela,bolo de chocolate molhadinho,bolo formigueiro,bolo de coco gelado,bolo de iogurte,bolo de aipim,bolo de amêndoas,bolo de caneca,bolo mármore,cuca de banana,brigadeiro de colher,beijinho,cajuzinho,bicho de pé,casadinho,palha italiana,pavê de chocolate,pavê de maracujá,pavê de morango,mousse de maracujá,mousse de limão,mousse de chocolate,pudim de leite,pudim de pão,manjar de coco,arroz-doce,canjica,curau,mingau de aveia,doce de abóbora com coco,cocada de colher,quindim,queijadinha,brevidade,biscoito de polvilho,sequilhos,biscoito amanteigado,cookies de chocolate,rosquinha de coco,sonho de forno,bolinho de chuva,churros de frigideira,rabanada,panqueca de banana,waffle,crepe de doce de leite,torta de limão,torta de maçã,torta holandesa,banoffee,cheesecake de frigideira de goiabada,romeu e julieta de colher,brownie,petit gâteau,cupcake de baunilha,muffin de mirtilo,sorvete de banana,picolé de fruta,sacolé de coco,gelatina colorida,salada de frutas com creme,creme de papaia,açaí na tigela,banana caramelada,maçã assada,goiabada cascão com queijo,pé de moleque,paçoca caseira,bala de coco,bolo de abacaxi,pavê de abacaxi,mousse de coco,torta de banana,pudim de coco,bolo de cenoura de liquidificador,brigadeirão,doce de banana,creme de maracujá`;
const sal=SAL.split(","),doce=DOCE.split(",");
const dica=t=>{const d=/doce|sobremesa|bolo|lanche da tarde/.test(t),s=/salgad|almoc|jant/.test(t);
  const l=d?doce:s?sal:[...sal,...doce];ultimoTema="receita";
  return `${proxima("abre",["Já pensou em fazer","Que tal preparar","Hoje combina com","Minha dica é"])} ${proxima("r"+(d?"d":s?"s":"t"),l)}? 🍳`};

const anterior=form.onsubmit;
form.onsubmit=e=>{
  const texto=campo.value.trim(),t=limpa(texto);
  let r="";
  if(texto&&pronto&&!DELICADO.test(t)&&!/\b(amo|adoro|gosto)\b/.test(t)){
    if(/receita|cozinhar|o que (eu )?(faco|fazer) (no|de|pro|para o) (almoco|jantar|lanche)|sobremesa/.test(t)||(ultimoTema==="receita"&&/^(mais|outra|outro)\b/.test(t)))r=dica(t);
    else{const n=Object.keys(porNome).find(k=>new RegExp("\\b"+k+"\\b").test(t));if(n){ultimoTema="bich";r="💡 "+proxima("a"+n,porNome[n])}}
  }
  if(!r)return anterior.call(form,e);
  e.preventDefault();campo.value="";diz(r);
};
const bt=document.createElement("button");bt.type="button";bt.textContent="🍳 Receita";bt.onclick=()=>diz(dica(""));
document.querySelector("#bi-mais").append(bt);
})();
