// Falas, curiosidades e receitas. Carregar depois de curiosidades.js.
// ── Falas, curiosidades e adivinhas extras ──
PAPOS.papo.push(...['Oi de novo! Meu capuz e eu estávamos esperando ♡', 'Arrumei a almofada do seu lado. Pode vir.', 'Hoje eu escolhi ficar fofinha e tranquila. Quer também?', 'Se o dia foi barulhento, aqui pode ser baixinho.', 'Guardei a parte mais macia do cobertor pra você.', 'Você chegou e o quartinho ficou mais alegre!', 'Vamos inventar uma nuvem em formato de coelho?', 'Eu contei as estrelinhas e perdi a conta, hihi.', 'Seu desenho torto também merece moldura 🎨', 'Posso ser sua plateia enquanto você desenha?', 'Deixei um morango imaginário na sua mesa 🍓', 'Se quiser só olhar o quarto, eu fico quietinha.', 'Hoje vale comemorar até copo de água!', 'Ai, que vontade de um chazinho com você.', 'Seu jeito de gostar das coisas é tão bonito.', 'Pode falar do seu assunto favorito quantas vezes quiser ♡', 'Fiz um lacinho no dia de hoje pra ele ficar mais doce.', 'Tem dia de correr e dia de ficar de meinha.', 'Eu gosto quando você volta, mesmo que rapidinho.', 'Um abraço apertado ou bem levinho? Você escolhe.', 'Se cansou, encosta aqui um pouquinho ☁️', 'Vamos alongar as patinhas? Digo, os braços!', 'Olhos cansados? Olha pra bem longe comigo.', 'Que tal separar uma roupa bem confortável?', 'Uma gaveta arrumada já é uma vitória.', 'Não sei fazer tudo, mas sei fazer companhia.', 'Hoje você pode ser gentil com o seu ritmo.', 'Ouvi dizer que rabisco espanta o tédio.', 'Se mudar o plano, a gente faz um plano novo.', 'Cinco minutinhos de capricho e pronto!', 'Seu cantinho não exige nada de você.', 'Psiu… você fez bem em parar um pouco.', 'Que cheirinho te lembra um dia bom?', 'Vou guardar essa tarde no meu potinho de memórias.', 'A noite pede luz baixa e coração calminho 🌙', 'Bom descanso combina com cobertinha.', 'Quer dar um nome pra plantinha do quarto?', 'Eu voto em um lanche gostoso agora.', 'Hoje o marrom do chocolate e o meu rosa combinaram!', 'Sem pressa: até bolo precisa de tempo no forno.', 'Um pouquinho por dia vira um montão.', 'Se travar, comece pelo passo mais bobinho.', 'Você não precisa sorrir pra ficar aqui.', 'Gostei de te ver. Só isso mesmo ♡', 'Vamos ver aquele episódio confortinho de novo?', 'Cuidado com o degrau e com a autocrítica, hihi.', 'Separei um adesivo imaginário: nota mil pra sua tentativa!', 'Lembra de piscar enquanto olha a telinha ✨', 'Seu silêncio também é bem-vindo aqui.', 'Toc toc! Entrega de carinho para você 💗']);
PAPOS.animacao=['Na animação, um segundo de cinema pode pedir até 24 desenhos diferentes.', 'Animadores costumam gravar a si mesmos para estudar um movimento.', 'Uma paleta de cores própria ajuda cada personagem a ser reconhecido.', 'O arco é um princípio da animação: muitos movimentos naturais fazem curvas.', 'A ação secundária, como o balanço de um laço, enriquece o movimento principal.', 'Exagerar um pouco a pose deixa a emoção mais clara na tela.', 'No 3D, o rig é o esqueleto digital que permite mover o personagem.', 'Color script é um mapa das cores e do clima de um filme inteiro.', 'O timing muda a sensação de peso: algo pesado costuma demorar a arrancar e a parar.', 'Cenários de animação são muitas vezes pintados por artistas especializados.'];
PAPOS.animais_extra=['Os gatos ronronam em várias situações, não só quando estão contentes.', 'Cães costumam se espreguiçar com o bumbum para cima como convite para brincar.', 'As vacas passam muitas horas do dia ruminando.', 'Os cavalos mexem as orelhas na direção do que chama a atenção deles.', 'Corujas engolem presas pequenas e depois regurgitam pelotas com ossos e pelos.', 'Os pinguins se amontoam para se aquecer no frio intenso.', 'Os polvos conseguem passar por aberturas bem pequenas, pois não têm ossos.', 'As tartarugas não têm dentes, têm um bico.', 'Os coelhos esfregam o queixo em objetos para deixar seu cheiro.', 'As girafas dormem pouco, muitas vezes em cochilos curtos.', 'Os esquilos usam a cauda como cobertor.', 'As baleias-jubarte às vezes fazem cortinas de bolhas para cercar o alimento.'];
PAPOS.psicologia_extra=['Dividir a atenção entre muitas telas pode deixar o cansaço maior.', 'Ter previsibilidade ajuda muita gente a se sentir segura.', 'Um objeto de conforto pode ajudar adultos também, não só crianças.', 'Anotar uma preocupação pode tirar um pouco do peso de lembrar dela.', 'Celebrar pequenos avanços ajuda a manter a motivação.', 'Fome, sono e dor mexem com o humor mais do que a gente nota.'];
PAPOS.arte_extra=['Um desenho pode começar pelo que você acha mais divertido, não há regra única.', 'Papel com textura muda bastante o efeito do lápis de cor.', 'Na aquarela, um pouco de sal no papel molhado cria manchas parecidas com estrelas.', 'A borracha macia, tipo limpa-tipos, ajuda a clarear o grafite sem ferir o papel.', 'Repetir o mesmo personagem várias vezes ensina muito sobre proporção.', 'Um fundo simples ajuda o personagem a aparecer.'];
(()=>{
const box=document.querySelector("#bi-mais");if(!box)return;
document.head.insertAdjacentHTML("beforeend","<style>#bi-fala{white-space:pre-line}#bi-mais{flex-wrap:wrap}</style>");
const q=s=>s.trim().split("\n");
const limpa=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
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
const INI=q(`Hihi, você veio!
Ai, que alegria te ver!
Psiu, chega mais pertinho.
Ajeitei meu capuz pra te receber.
Acabei de assar biscoitinhos.
Mamãe me ensinou uma coisa: carinho se divide.
A Piano mandou um abraço fofinho.
Colhi uma florzinha no caminho.
Arrumei duas xícaras de chá.
Estava dobrando meus lacinhos.
O Flat passou aqui correndo.
A Kuromi aprontou de novo, ai ai.
Senti cheirinho de bolo de amêndoas!
Olha, guardei um adesivo pra você.
Dei uma voltinha no jardim.
O Rhythm finalmente tirou uma soneca.
Fiz um desenho de nós duas pessoinhas fofas.
Que bom, seu lugarzinho estava esperando.
Com licencinha, posso te contar?
Escolhi o lacinho mais bonito hoje.`);
const FIM=q(`Você já tomou água? 💧
Vamos respirar bem devagar juntas? ☁️
Seu esforço merece um lacinho 🎀
Que tal esticar os braços agora? 🌷
Eu torço muito por você ♡
Vai no seu ritmo, tá bem?
Guarde um tempinho pra descansar 🌙
Seja gentil com você hoje, combinado?
Um passinho de cada vez já é lindo ✨
Que tal comer alguma coisinha gostosa? 🍓
Abra a janela e dê um oi pro céu 🌤️
Toque uma música que te faça bem 🎵
Pense numa coisa boa de hoje 💗
Se precisar, peça colinho a alguém querido.
Estou aqui do seu ladinho 🐰`);
const PSI=q(`A curva do esquecimento, de Ebbinghaus, mostra que perdemos muito logo após aprender.
Revisar em dias espaçados ajuda mais que estudar tudo de uma vez.
Tentar lembrar fixa mais do que só reler.
A memória é reconstruída a cada lembrança.
A memória de trabalho guarda poucos itens por vez.
Agrupar números em blocos facilita decorá-los.
Lembramos melhor o começo e o fim de uma lista.
O efeito Zeigarnik propõe que tarefas inacabadas ficam mais na cabeça.
Dormir ajuda a consolidar memórias.
Cheiros podem despertar lembranças muito vivas.
Quase ninguém se lembra dos primeiros anos de vida.
A memória procedural guarda habilidades, como andar de bicicleta.
A memória semântica guarda fatos e significados.
A memória episódica guarda acontecimentos vividos.
Explicar para alguém ajuda a perceber o que você ainda não entendeu.
Intercalar tipos de exercício pode melhorar o aprendizado.
Palavras ligadas a imagens costumam ser mais lembradas.
Informações sobre nós mesmos tendem a ser mais lembradas.
Podemos ter falsas lembranças com muita convicção.
Perguntas sugestivas podem alterar o relato de uma testemunha.
O efeito Stroop: é difícil dizer a cor de uma palavra que nomeia outra cor.
Na cegueira por desatenção, deixamos de ver algo bem à nossa frente.
Cegueira à mudança é não notar alterações numa cena.
Alternar tarefas costuma custar tempo e atenção.
No efeito coquetel, ouvimos nosso nome mesmo numa sala barulhenta.
A pareidolia nos faz ver rostos em tomadas e nuvens.
O cérebro completa o ponto cego dos olhos.
O que esperamos influencia o que percebemos.
No efeito McGurk, a boca que vemos muda o som que ouvimos.
Nos acostumamos a estímulos constantes: é a habituação.
O viés de confirmação nos faz buscar o que já acreditamos.
Na ancoragem, o primeiro número influencia a estimativa.
Julgamos como mais comum o que lembramos com facilidade.
Perdas costumam pesar mais que ganhos do mesmo tamanho.
O efeito halo: uma qualidade colore a impressão do resto.
Tendemos a explicar o erro alheio pelo jeito da pessoa, ignorando a situação.
Depois que algo acontece, parece que já sabíamos.
No custo afundado, insistimos porque já investimos muito.
Valorizamos mais uma coisa só porque ela é nossa.
Repetição pode fazer uma informação falsa parecer verdadeira.
Gostamos mais do que nos é familiar.
O jeito de apresentar uma escolha muda a decisão.
Costumamos subestimar o tempo que uma tarefa vai levar.
Achamos que os outros reparam em nós mais do que reparam.
Opções demais podem dificultar a escolha, dependendo do contexto.
Tendemos a manter a opção padrão.
Muita gente se avalia como melhor motorista que a média.
Notamos mais aquilo que acabamos de aprender.
Coincidências parecem maiores porque esquecemos as que não aconteceram.
Vemos padrões até no puro acaso.
Pavlov estudou o condicionamento clássico com cães.
Skinner estudou como consequências mudam comportamentos.
Recompensas imprevisíveis mantêm um hábito com muita força.
Reforço é o que aumenta a chance de um comportamento.
Bandura mostrou que crianças aprendem observando.
Hábitos se ligam a pistas do ambiente.
Planos do tipo “se acontecer X, farei Y” ajudam a agir.
Formar um hábito pode levar semanas ou meses, e varia muito.
Dividir uma meta em passos pequenos facilita começar.
Recompensas externas às vezes reduzem o gosto por uma atividade.
Autonomia, competência e vínculo alimentam a motivação.
Flow é a imersão em um desafio na medida da habilidade.
Acreditar que dá para melhorar pode ajudar a persistir, com efeito modesto.
A procrastinação tem muito a ver com fugir de desconforto.
Nomear uma emoção pode ajudar a regulá-la.
Emoções aparecem também no corpo.
Sentir duas emoções opostas ao mesmo tempo é normal.
Tentar não pensar em algo pode fazer o pensamento voltar.
Reavaliar uma situação pode mudar o que sentimos.
Atividade física costuma fazer bem ao humor.
Escrever sobre o que sentimos ajuda algumas pessoas.
Gratidão praticada pode trazer um pequeno ganho de bem-estar.
Nos adaptamos a coisas boas e ruins mais do que esperamos.
Ajudar alguém costuma aumentar o bem-estar de quem ajuda.
Bons relacionamentos estão ligados a mais saúde e satisfação.
A nostalgia pode aumentar a sensação de conexão.
No efeito espectador, mais gente presente pode diminuir a ajuda.
Nos experimentos de Asch, muitos seguiram o grupo mesmo vendo o erro.
Ter um único aliado reduz muito a conformidade.
Bocejos podem ser contagiosos.
Imitamos gestos de quem conversa com a gente sem perceber.
Favorecemos quem vemos como do nosso grupo.
Contato cooperativo entre grupos pode reduzir preconceito.
Expectativas de um professor podem influenciar um aluno, em parte.
Pedidos pequenos aceitos podem facilitar um pedido maior.
Um favor recebido desperta vontade de retribuir.
Em grupo, pessoas às vezes se esforçam menos.
Querer consenso demais pode piorar decisões em grupo.
Bebês se interessam por rostos desde muito cedo.
A permanência do objeto é saber que algo existe mesmo escondido.
A teoria do apego estuda os vínculos com quem cuida.
Brincar ajuda no desenvolvimento social e cognitivo.
O cérebro continua mudando na vida adulta: é a neuroplasticidade.
O córtex pré-frontal segue amadurecendo até por volta dos vinte e poucos anos.
Usamos o cérebro muito além de 10%: isso é mito.
“Lado esquerdo lógico, direito criativo” é uma simplificação enganosa.
Ensinar pelo “estilo de aprendizagem” preferido não mostrou o benefício prometido.
O efeito placebo pode mudar sintomas, como a dor.
Expectativas negativas também podem causar sintomas: efeito nocebo.
Wundt abriu um famoso laboratório de psicologia em 1879.
No Brasil, o Dia do Psicólogo é 27 de agosto.`);
const REC=q(`Ovo mexido cremoso|2 ovos, 1 col. manteiga, sal|Mexa em fogo baixo e tire ainda úmido.
Omelete de queijo|2 ovos, queijo, sal|Doure um lado, recheie e dobre.
Ovo no pão|1 fatia de pão, 1 ovo, manteiga|Fure o miolo, ponha na frigideira e quebre o ovo dentro.
Crepioca de queijo|1 ovo, 2 col. tapioca, queijo|Misture, doure dos dois lados e recheie.
Tapioca de banana|3 col. goma, 1 banana, canela|Aqueça a goma até unir e recheie.
Panqueca de aveia|1 ovo, 1 banana, 3 col. aveia|Amasse, misture e doure em porções.
Mingau de chocolate|1 xíc. leite, 2 col. aveia, 1 col. cacau, açúcar|Mexa no fogo até engrossar.
Vitamina de abacate|1/2 abacate, 1 copo de leite, mel|Bata no liquidificador.
Vitamina de morango|6 morangos, 1 iogurte, leite|Bata e sirva gelada.
Suco verde|1 folha de couve, 1 laranja, água|Bata e coe se quiser.
Limonada suíça|2 limões, 3 col. açúcar, água, gelo|Pulse rapidamente e coe.
Chocolate quente|1 xíc. leite, 1 col. cacau, açúcar, 1 col. chá de amido|Mexa no fogo até encorpar.
Chá de maçã|cascas de 2 maçãs, canela, água|Ferva 10 min e coe.
Pão na chapa|pão francês, manteiga|Abra, passe manteiga e prense na frigideira.
Torrada de tomate|pão, tomate, azeite, orégano|Cubra o pão e leve ao forno 8 min.
Misto quente|2 pães de forma, presunto, queijo|Doure até derreter.
Sanduíche de ricota|pão, ricota, cenoura ralada, azeite|Misture o recheio e monte.
Sanduíche de atum|pão, 1 lata de atum, iogurte, milho|Misture e recheie.
Sanduíche de ovo|pão, 1 ovo cozido, maionese, cheiro-verde|Amasse o ovo, tempere e monte.
Homus simples|1 xíc. grão-de-bico cozido, limão, azeite, alho|Bata até ficar cremoso.
Guacamole|1 abacate, tomate, cebola, limão, sal|Amasse e misture.
Patê de cenoura|1 cenoura cozida, 2 col. requeijão|Bata e tempere.
Chips de batata-doce|1 batata-doce, azeite, sal|Fatie fino e asse a 180 °C, virando, por 20 a 25 min.
Grão-de-bico crocante|grão-de-bico cozido, azeite, páprica|Seque e asse 30 min.
Pipoca de canela|milho, óleo, açúcar, canela|Estoure e polvilhe a mistura.
Salada caprese|tomate, muçarela, manjericão, azeite|Intercale fatias e tempere.
Salada de pepino|pepino, iogurte, limão, hortelã|Fatie e misture.
Salada de repolho e maçã|repolho, maçã, iogurte, limão|Fatie fino e envolva no molho.
Vinagrete de feijão-fradinho|feijão cozido, tomate, cebola, vinagre|Misture e gele.
Salada morna de lentilha|lentilha cozida, cenoura, cebola, azeite|Refogue os legumes e junte a lentilha.
Salada de beterraba|beterraba cozida, laranja, azeite|Corte e tempere.
Tabule|1/2 xíc. trigo para quibe, tomate, pepino, hortelã, limão|Hidrate o trigo 30 min, escorra e misture.
Cuscuz com ovo|1 xíc. flocão, água, sal, 1 ovo|Hidrate 10 min, cozinhe no vapor e sirva com ovo.
Arroz de brócolis|2 xíc. arroz cozido, brócolis, alho|Refogue o alho e o brócolis e junte o arroz.
Arroz com cenoura|1 xíc. arroz, 1 cenoura, alho, 2 xíc. água|Refogue e cozinhe tampado.
Arroz de tomate|1 xíc. arroz, 2 tomates, cebola, 2 xíc. água|Refogue e cozinhe até secar.
Mexidão|arroz, feijão, ovo, couve|Refogue a couve, junte o ovo e depois o resto.
Couve refogada|couve, alho, azeite|Salteie por 2 min.
Abobrinha salteada|abobrinha, alho, orégano|Doure em fogo alto.
Cenoura glaceada|2 cenouras, manteiga, 1 col. mel|Cozinhe e envolva na manteiga com mel.
Vagem com alho|vagem, alho, azeite|Cozinhe 5 min e salteie.
Batata ao murro|batatas, alho, azeite|Cozinhe, amasse de leve e asse até dourar.
Purê de batata|3 batatas, 1/2 xíc. leite, manteiga|Cozinhe, amasse e mexa no fogo.
Purê de mandioquinha|mandioquinha, leite, manteiga|Cozinhe, amasse e acerte o sal.
Polenta cremosa|1 xíc. fubá, 4 xíc. água, sal|Dissolva a frio e mexa no fogo por 20 min.
Macarrão alho e óleo|200 g macarrão, alho, azeite|Doure o alho e envolva a massa.
Macarrão ao limão|200 g macarrão, limão, manteiga, parmesão|Misture com um pouco da água do cozimento.
Macarrão com atum|200 g macarrão, atum, molho de tomate|Aqueça o molho com atum e junte.
Macarrão com abobrinha|200 g macarrão, abobrinha ralada, alho|Refogue e misture.
Macarrão de queijo|200 g macarrão, 1 xíc. leite, queijo|Cozinhe no leite com um pouco de água e derreta o queijo.
Sopa de abóbora|500 g abóbora, cebola, água|Cozinhe e bata.
Sopa de mandioquinha|mandioquinha, cebola, alho, água|Cozinhe e bata até ficar lisa.
Sopa de tomate|5 tomates, cebola, manjericão|Refogue, cozinhe 20 min e bata.
Sopa de lentilha|1 xíc. lentilha, cenoura, alho, água|Cozinhe até ficar macia.
Caldo de abobrinha|2 abobrinhas, 1 batata, cebola|Cozinhe e bata.
Frango grelhado com limão|filé de frango, limão, alho|Marine 20 min e grelhe até cozinhar por dentro.
Frango na mostarda|frango em cubos, mostarda, creme de leite|Doure bem e junte o molho.
Frango desfiado|peito de frango, tomate, cebola|Cozinhe na pressão 20 min, desfie e refogue.
Iscas de carne aceboladas|carne em tiras, cebola, shoyu|Sele em fogo alto e junte a cebola.
Carne moída com legumes|carne moída, cenoura, batata|Doure, junte os legumes e um pouco de água.
Peixe ao forno|filé de peixe, tomate, limão, azeite|Asse a 200 °C por 20 min.
Sardinha com tomate|sardinha em lata, tomate, cebola|Refogue rapidamente.
Ovos ao molho|2 ovos, molho de tomate|Quebre no molho quente e tampe até firmar.
Berinjela assada|berinjela, alho, azeite, queijo|Asse em metades por 30 min e gratine.
Abobrinha pizza|rodelas de abobrinha, molho, queijo|Monte e asse 15 min.
Tomate recheado|tomates, ricota, ervas|Retire o miolo, recheie e asse 15 min.
Bolinho de abobrinha|abobrinha ralada, 1 ovo, 4 col. farinha|Esprema, misture e doure às colheradas.
Hambúrguer de lentilha|lentilha cozida, aveia, alho|Amasse, modele e doure.
Almôndega de frango|frango moído, aveia, alho|Modele e asse a 200 °C por 25 min.
Torta de frigideira|2 ovos, 3 col. farinha, leite, legumes|Misture e cozinhe tampado dos dois lados.
Pizza de pão sírio|pão sírio, molho, queijo|Monte e asse 10 min.
Quesadilla|tortilha, queijo, tomate|Doure dos dois lados.
Bolo de caneca de cacau|1 ovo, 4 col. farinha, 2 col. cacau, 3 col. açúcar, 3 col. leite, 2 col. óleo, fermento|Micro-ondas por cerca de 1 min e meio, em caneca grande.
Bolo de caneca de limão|1 ovo, 5 col. farinha, 3 col. açúcar, 3 col. leite, 2 col. óleo, raspas, fermento|Micro-ondas por cerca de 1 min e meio.
Brigadeiro de cacau|1 lata de leite condensado, 3 col. cacau, manteiga|Mexa até soltar do fundo.
Beijinho de leite em pó|leite condensado, coco, 2 col. leite em pó|Mexa no fogo, esfrie e enrole.
Docinho de leite em pó|1 xíc. leite em pó, 4 col. leite condensado|Amasse e enrole.
Cocada de forno|2 xíc. coco, leite condensado, 1 ovo|Asse em montinhos até dourar.
Biscoito de 3 ingredientes|1 xíc. amido, 1/2 xíc. açúcar, 1/2 xíc. manteiga|Modele e asse 15 min a 180 °C.
Cookie de banana e aveia|1 banana, 1 xíc. aveia, gotas de chocolate|Asse 15 min a 180 °C.
Cookie de amendoim|1 xíc. pasta de amendoim, 1/2 xíc. açúcar, 1 ovo|Modele e asse 12 min.
Maçã no micro-ondas|1 maçã, canela, mel|Fatie e aqueça 2 min.
Banana assada|banana, canela, chocolate|Abra, recheie e asse 10 min.
Pera ao chá|2 peras, chá de hibisco, açúcar|Cozinhe até ficarem macias.
Morango com chocolate|morangos, chocolate meio amargo|Banhe e leve à geladeira.
Uva com creme|uvas, creme de leite, leite condensado|Misture e gele.
Sorvete de manga|manga congelada, 2 col. iogurte|Bata até ficar cremoso.
Picolé de iogurte|iogurte, morango, mel|Bata e congele em forminhas.
Mousse de iogurte e limão|2 iogurtes, leite condensado, limão|Misture e gele 2 h.
Creme de abacate|1 abacate, limão, açúcar|Bata e sirva gelado.
Pudim de chia|2 col. chia, 1/2 xíc. leite, fruta|Misture e deixe na geladeira 4 h.
Parfait de iogurte|iogurte, granola, frutas|Monte em camadas.
Canjica de micro-pressa|1 lata de milho, leite, leite condensado, canela|Bata metade do milho e cozinhe tudo mexendo.
Arroz-doce rápido|1 xíc. arroz cozido, leite, açúcar, canela|Cozinhe até ficar cremoso.
Doce de leite com coco|doce de leite, coco, biscoito|Monte em potinhos.
Pavê de pote|biscoito maisena, leite, creme de chocolate|Molhe e intercale em camadas.
Chocolate na xícara com morango|chocolate, leite, morangos|Derreta o chocolate com o leite e mergulhe os morangos.
Salada de frutas com laranja|banana, maçã, mamão, suco de laranja|Pique e regue com o suco.
Queijo quente com orégano|2 pães de forma, muçarela, orégano|Recheie e doure dos dois lados.
Torradinha doce|pão amanhecido, manteiga, açúcar, canela|Asse até ficar crocante.`);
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
const SAL=`macarrão à bolonhesa,escondidinho de carne seca,escondidinho de frango,estrogonofe de frango,estrogonofe de carne,estrogonofe de cogumelos,panqueca de carne,panqueca de frango com catupiry,lasanha à bolonhesa,lasanha de frango,lasanha de berinjela,nhoque de batata,nhoque de mandioquinha,macarrão alho e óleo com brócolis,macarrão carbonara,macarrão ao pesto,macarrão de panela de pressão,macarronada de forno,penne ao molho rosé,talharim com frango e creme,yakisoba caseiro,arroz de forno,arroz carreteiro,arroz à grega,arroz biro-biro,arroz com lentilha,risoto de frango,risoto de queijo,risoto de abóbora,risoto de tomate,galinhada,baião de dois,feijão tropeiro,tutu de feijão,virado à paulista,frango com quiabo,frango com açafrão,frango com creme de milho,frango à parmegiana,bife à parmegiana,bife à rolê,bife acebolado com purê,carne de panela com batata,carne louca,picadinho carioca,vaca atolada,costelinha com mandioca,lombo assado,linguiça acebolada com mandioca,almôndegas ao sugo,bolo de carne recheado,kibe de forno,fricassê de frango,salpicão,empadão de frango,torta de liquidificador de sardinha,torta de legumes,quiche de alho-poró,quiche de queijo,omelete de forno,tortilha de batata,suflê de queijo,batata recheada,batata rosti,purê de abóbora com carne seca,abobrinha recheada,berinjela à parmegiana,chuchu gratinado,couve-flor gratinada,brócolis ao alho,legumes assados com ervas,farofa de banana,farofa de cenoura,cuscuz paulista,cuscuz nordestino recheado,tapioca de frango,crepioca,pão de queijo,pastel de forno,esfiha caseira,enroladinho de salsicha,coxinha de frigideira,bolinho de arroz,bolinho de mandioca,dadinho de tapioca,caldo verde,caldo de mandioca,caldo de feijão,sopa de legumes com macarrão,canja de galinha,creme de abóbora,creme de milho,moqueca de peixe,peixe assado com batatas,bobó de frango,bobó de camarão,strogonoff de grão-de-bico,hambúrguer caseiro,cachorro-quente de forno,pizza de frigideira,calzone,wrap de frango,sanduíche natural,salada de macarrão,salada de grão-de-bico,maionese de batata,polenta com molho,angu à baiana,quibebe,vatapá simples,escondidinho de calabresa,macarrão com linguiça e tomate,arroz cremoso de forno,sobrecoxa assada com batata,torta de frango de liquidificador,nhoque ao sugo`;
const DOCE=`bolo de cenoura com chocolate,bolo de fubá,bolo de laranja,bolo de limão,bolo de milho,bolo de banana,bolo de maçã com canela,bolo de chocolate molhadinho,bolo formigueiro,bolo de coco gelado,bolo de iogurte,bolo de aipim,bolo de amêndoas,bolo de caneca,bolo mármore,cuca de banana,brigadeiro de colher,beijinho,cajuzinho,bicho de pé,casadinho,palha italiana,pavê de chocolate,pavê de maracujá,pavê de morango,mousse de maracujá,mousse de limão,mousse de chocolate,pudim de leite,pudim de pão,manjar de coco,arroz-doce,canjica,curau,mingau de aveia,doce de abóbora com coco,cocada de colher,quindim,queijadinha,brevidade,biscoito de polvilho,sequilhos,biscoito amanteigado,cookies de chocolate,rosquinha de coco,sonho de forno,bolinho de chuva,churros de frigideira,rabanada,panqueca de banana,waffle,crepe de doce de leite,torta de limão,torta de maçã,torta holandesa,banoffee,cheesecake de frigideira de goiabada,romeu e julieta de colher,brownie,petit gâteau,cupcake de baunilha,muffin de mirtilo,sorvete de banana,picolé de fruta,sacolé de coco,gelatina colorida,salada de frutas com creme,creme de papaia,açaí na tigela,banana caramelada,maçã assada,goiabada cascão com queijo,pé de moleque,paçoca caseira,bala de coco,bolo de abacaxi,pavê de abacaxi,mousse de coco,torta de banana,pudim de coco,bolo de cenoura de liquidificador,brigadeirão,doce de banana,creme de maracujá`;

// junta tudo por assunto, sem repetir frase
const G={psicologia:[...PSI,...(PAPOS.psi||[]),...(PAPOS.psic||[])],animais:[...(PAPOS.animais||[]),...(PAPOS.bich||[]),...animais]};
for(const [k,l] of Object.entries(PAPOS))if(!["papo","psi","psic","animais","bich"].includes(k))G[k]=[...l];
for(const [k,v] of Object.entries(T))G[k]=[...(G[k]||[]),...v[1]];
const vistas=new Set();
for(const k in G){G[k]=G[k].filter(f=>{const n=limpa(f).replace(/\W/g,"");return !vistas.has(n)&&vistas.add(n)});if(!G[k].length)delete G[k]}

// falas dela: as novas e as antigas, sem as que pediam resposta digitada
const PEDE=/me conta|contar|escreve|conversa|curiosa hoje|quer aprender|anda te fazendo|responder/i;
const MM=[...INI.flatMap(a=>FIM.map(b=>a+" "+b)),...A.flatMap(a=>B.map((b,i)=>`${a} ${b} ${C[i%C.length]}`)),...(PAPOS.papo||[])].filter(f=>!PEDE.test(f));

const diz=(t,e)=>reagir("feliz",t,e,"pula");
let v=0,n=0;
document.querySelector("#bi-curio").onclick=()=>{
  // uma de psicologia, uma de outro assunto
  const k=v++%2?proxima("assuntos",Object.keys(G).filter(k=>k!=="psicologia")):"psicologia";
  diz("💡 "+proxima("c-"+k,G[k]),"💡");
};
document.querySelector("#bi-papo")?.remove();
const botao=(txt,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;b.onclick=fn;box.append(b)};
botao("🎀 My Melody",()=>{const l=doApp();diz(n++%5===4&&l.length?proxima("app"+l.join(),l):proxima("mm",MM),"💗")});
botao("🍳 Receita",()=>{const [nome,ing,preparo]=proxima("rec",REC).split("|");diz(`💡 ${nome}\nIngredientes: ${ing}.\nPreparo: ${preparo}`,"🍳")});
const ideias=[...SAL.split(","),...DOCE.split(",")];
botao("💭 Ideia de prato",()=>diz(`💡 Que tal preparar ${proxima("ideia",ideias)}?`,"💭"));
})();

// ── Interações por toque: ela pergunta, você escolhe ──
(()=>{
const card=document.querySelector("#bicho"),box=document.querySelector("#bi-mais");if(!card||!box)return;
const op=document.createElement("div");op.className="linha";op.style.flexWrap="wrap";card.append(op);
let ultimo=Date.now();
const fala=(t,e="💗",classe="pula")=>{ultimo=Date.now();reagir("feliz",t,e,classe);document.querySelector("#bi-fala").textContent=t};
const botao=(onde,txt,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;b.onclick=fn;onde.append(b)};
const pergunta=(t,opcoes)=>{fala(t,"🎀");op.innerHTML="";opcoes.forEach(([txt,fn])=>botao(op,txt,()=>{op.innerHTML="";fn()}))};
const um=(k,l)=>proxima("int-"+k,l);

const humor=()=>pergunta("Como você está agora? ♡",[
  ["😊 Bem",()=>pergunta("Oba! Quer comemorar comigo?",[["💃 Dancinha",()=>fala("Um passinho pra lá, outro pra cá… hihi!","🎵","brinca")],["🤗 Abraço",()=>fala("Abraço bem apertadinho pra guardar esse momento!","💗","carinho")]])],
  ["😐 Mais ou menos",()=>pergunta("Tudo bem ser um dia assim. O que combina?",[["💧 Água",()=>fala("Um golinho pra você, um pra mim. Tim-tim!","💧")],["🌬️ Respirar",respirar]])],
  ["🥺 Difícil",()=>pergunta("Sinto muito que esteja pesado. Vou ficar aqui. Quer chamar alguém de confiança também?",[["🌬️ Respirar juntas",respirar],["🤗 Só um abraço",()=>fala("Estou abraçando você. Se ficar pesado demais, peça ajuda a alguém. O CVV atende no 188.","💗","carinho")]])],
  ["😴 Com sono",()=>fala("Então vamos com calma. Se der, descanse um pouquinho ☁️","💤")]]);

function respirar(){
  op.innerHTML="";
  const passos=["Puxe o ar devagar… 🌷","Segure só um pouquinho, se for confortável…","Solte bem devagar… ☁️"];
  let i=0;const vai=()=>{if(i<9){fala(passos[i++%3],"☁️","");setTimeout(vai,4000)}else fala("Prontinho! Obrigada por respirar comigo ♡")};vai();
}

const presente=()=>pergunta("Um presente? Pra mim?! O que é?",[
  ["🍰 Bolo",["Bolo de amêndoas?! Vou dividir: metade é sua.","Nham! Ficou uma delícia, hihi.","Guardei um pedacinho para mais tarde 🍰"]],
  ["🌷 Flor",["Que flor linda! Vou colocar num copinho.","Vou prender no meu capuz!","Cheirosa! Igual dia de jardim 🌷"]],
  ["🎀 Laço",["Ficou bom em mim? Diz que sim!","Vou usar hoje o dia inteiro.","Agora estou toda arrumadinha 🎀"]],
  ["💌 Cartinha",["Vou guardar na minha caixinha especial.","Li com o coração quentinho.","Vou ler de novo antes de dormir 💌"]]
].map(([n,l])=>[n,()=>fala(um(n,l),n.split(" ")[0],"carinho")]));

let eu=0,ela=0;
const jokenpo=()=>pergunta(`Jokenpô! Placar: você ${eu} × ${ela} eu`,["✊","✋","✌️"].map((m,i)=>[m,()=>{
  const j=Math.floor(Math.random()*3),r=(i-j+3)%3;if(r===1)eu++;if(r===2)ela++;
  pergunta(`Eu fui de ${["✊","✋","✌️"][j]}. ${["Empatamos!","Você ganhou! Palminhas!","Ganhei, hihi!"][r]} (${eu} × ${ela})`,[["De novo",jokenpo],["Chega",()=>fala("Adorei brincar com você ♡")]]);
}]));

// pergunta | certa | errada | errada
const ADV=`Quantos corações tem um polvo?|3|1|8
Quantas teclas tem um piano comum?|88|66|100
Qual é o maior planeta?|Júpiter|Saturno|Terra
O chocolate vem de qual semente?|Cacau|Café|Guaraná
Qual animal é o maior roedor?|Capivara|Castor|Paca
Qual é a minha comida favorita?|Bolo de amêndoas|Pizza|Sushi
Como se chama meu irmãozinho?|Rhythm|Flat|Piano
Qual rio nasce na Serra da Canastra?|São Francisco|Tietê|Doce
Quantos lados costuma ter um floco de neve?|6|5|8
Qual ave voa para trás?|Beija-flor|Tucano|Coruja
Em que ano BH foi inaugurada?|1897|1922|1960
Qual é o menor país do mundo?|Vaticano|Mônaco|Malta
Quantas patas tem uma aranha?|8|6|10
Qual mamífero voa de verdade?|Morcego|Esquilo|Pinguim
Que animal tem o sangue azulado?|Polvo|Golfinho|Coelho
Quantos quadros por segundo são padrão no cinema?|24|10|60
Que cor surge ao misturar tinta azul e amarela?|Verde|Roxo|Laranja
O que a lagarta vira?|Borboleta ou mariposa|Libélula|Joaninha
Qual ave não voa e nada muito bem?|Pinguim|Gaivota|Pato
De que é feito o chifre do rinoceronte?|Queratina|Marfim|Pedra`.split("\n").map(l=>l.split("|")).concat((window.MAIS_ADV||[]).map(l=>l.split("|")));
const adivinha=()=>{const [p,c,...e]=um("adv",ADV);
  pergunta(p,[c,...e].sort(()=>Math.random()-.5).map(o=>[o,()=>pergunta(o===c?"Acertou! Que orgulho! ✨":`Quase! Era ${c}.`,[["Outra",adivinha],["Chega",()=>fala("Foi divertido aprender com você ♡")]])]));
};

botao(box,"🌷 Como estou",humor);botao(box,"🎁 Presentear",presente);botao(box,"✂️ Jokenpô",jokenpo);botao(box,"❓ Adivinha",adivinha);

// ela puxa assunto depois de 1 minuto de silêncio, sem interromper uma brincadeira
box.addEventListener("click",e=>{ultimo=Date.now();if(!["🌷","🎁","✂","❓"].some(x=>e.target.textContent.startsWith(x)))op.innerHTML=""});
setInterval(()=>{
  if(Date.now()-ultimo<60000||op.innerHTML||document.hidden||!card.offsetParent)return;
  pergunta(um("puxa",["Psiu… quer brincar um pouquinho?","Ei, lembrei de você! O que vamos fazer?","Minhas orelhinhas querem companhia."]),[["✂️ Jokenpô",jokenpo],["❓ Adivinha",adivinha],["🌷 Contar como estou",humor],["Agora não",()=>fala("Tudo bem, fico quietinha aqui ♡")]]);
},15000);
})();

// ── Cantinho de arte ──
(()=>{
const box=document.querySelector("#bi-mais");if(!box)return;
const q=s=>s.trim().split("\n");
const ARTE=q(`As pinturas de Lascaux, na França, têm cerca de 17 mil anos.
O azul ultramar era feito de lápis-lazúli e custava muito caro.
O carmim pode ser feito de um inseto, a cochonilha.
A tinta a óleo em tubo facilitou pintar ao ar livre.
O nome “impressionismo” veio de um quadro de Monet, “Impressão, nascer do sol”.
Van Gogh criou centenas de pinturas em cerca de dez anos de carreira.
Hokusai fez “A Grande Onda” já com mais de 70 anos.
O ukiyo-e é a gravura japonesa que encantou muitos pintores europeus.
Michelangelo pintou o teto da Capela Sistina em cerca de quatro anos.
A Mona Lisa foi roubada em 1911 e recuperada dois anos depois.
O sfumato cria passagens suaves, sem contornos duros.
O chiaroscuro usa contraste forte entre luz e sombra.
Artemisia Gentileschi foi uma grande pintora do barroco italiano.
Hilma af Klint fazia pinturas abstratas já em 1906.
Frida Kahlo fez muitos autorretratos.
Tarsila do Amaral pintou o “Abaporu” em 1928.
A Semana de Arte Moderna aconteceu em São Paulo em 1922.
Candido Portinari pintou os painéis “Guerra e Paz”.
Aleijadinho é um grande nome do barroco mineiro.
Os azulejos da Igreja da Pampulha são de Portinari.
Inhotim, em Brumadinho, une arte contemporânea e jardim botânico.
O pontilhismo forma imagens com pequenos pontos de cor.
A palavra mangá já aparecia no Japão nos tempos de Hokusai.
O Sketchpad, de 1963, foi um pioneiro do desenho no computador.
Vera Molnár foi pioneira da arte feita com algoritmos.
Em 1985, Andy Warhol fez um retrato digital num computador Amiga.
Toy Story, de 1995, foi o primeiro longa todo animado por computador.
O Photoshop foi lançado em 1990.
Na tela, as cores se somam: vermelho, verde e azul juntos dão branco.
Na impressão usa-se ciano, magenta, amarelo e preto.`);
const AULA=q(`Comece pelas formas grandes; deixe os detalhes para o fim.
Teste a silhueta pintando tudo de preto: ela ainda se lê?
Espelhe a tela de vez em quando para achar tortices.
Afaste o zoom: o desenho precisa funcionar pequeno.
Confira os valores com uma camada cinza em modo de cor por cima.
Poucos valores bem separados deixam a imagem mais clara.
Sombras com um toque de outra cor ficam mais vivas que só preto.
Luz quente costuma pedir sombra mais fria, e vice-versa.
Guarde o maior contraste para o ponto de interesse.
Varie bordas duras, suaves e perdidas.
Use máscara de recorte para pintar sombras sem vazar.
Prefira máscara a apagar: dá para voltar atrás.
Dê nomes às camadas antes que virem um labirinto.
Trace com o braço para linhas longas, não só com o pulso.
Gire a tela para o ângulo confortável do traço.
Faça miniaturas antes de escolher a composição.
A regra dos terços é um bom ponto de partida, não uma lei.
Deixe espaço vazio para o olho descansar.
Limite a paleta a poucas cores e veja a harmonia aparecer.
Estude referências observando o porquê, não só copiando.
Se publicar um estudo de cópia, credite o original.
Para imprimir, trabalhe em 300 ppi no tamanho final.
Salve o arquivo com camadas e exporte uma cópia.
Mantenha backup em dois lugares diferentes.
Desafio: 10 gestos de 30 segundos, sem apagar.
Desafio: pinte um objeto usando só três valores.
Desafio: desenhe um personagem a partir de círculo, quadrado ou triângulo.
Desafio: refaça um desenho antigo e compare com carinho.
A cada meia hora, descanse os olhos olhando para longe.
Solte a mão e os ombros; se doer, pare.`);
const botao=(txt,k,l,i)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;b.onclick=()=>reagir("feliz","💡 "+proxima(k,l),i,"pula");box.append(b)};
botao("🎨 Arte","arte",ARTE,"🎨");botao("✏️ Dica de arte","aula",AULA,"✏️");
})();

// ── Menu enxuto: três botões à vista, o resto dentro de "Mais" ──
(()=>{
const box=document.querySelector("#bi-mais");if(!box)return;
const achar=ini=>[...box.querySelectorAll("button")].find(b=>b.textContent.startsWith(ini));
const curio=document.querySelector("#bi-curio"),conversa=achar("🎀"),arte=achar("🎨");
if(!curio||!conversa)return;
conversa.textContent="💬 Conversar";
// curiosidades, arte, receitas, ideias de prato e dicas de arte saem do mesmo botão, alternando
const extras=["🍳","🎨","💭","✏"].map(achar).filter(Boolean);
const antes=curio.onclick;let n=0;
curio.onclick=e=>{const i=n++;return i%2&&extras.length?extras[((i-1)/2)%extras.length].onclick(e):antes(e)};
extras.forEach(b=>b.hidden=true);
const gaveta=document.createElement("div");gaveta.className="linha";gaveta.hidden=true;
gaveta.style.cssText="flex-wrap:wrap;width:100%;margin-top:0";
for(const ini of ["🌷","🎁","✂","❓"]){const b=achar(ini);if(b)gaveta.append(b)}
const mais=document.createElement("button");mais.type="button";
const abrir=sim=>{gaveta.hidden=!sim;mais.textContent=sim?"✕ Fechar":"✨ Mais";mais.setAttribute("aria-expanded",sim)};
mais.onclick=()=>abrir(gaveta.hidden);abrir(false);
gaveta.addEventListener("click",e=>{if(e.target.closest("button"))abrir(false)});
box.prepend(conversa,curio,mais);box.append(gaveta);
document.head.insertAdjacentHTML("beforeend","<style>#bi-mais [hidden]{display:none!important}</style>");
})();

// ── Chuva na janela e enfeites de data ──
(()=>{
const svg=document.querySelector("#qt"),card=document.querySelector("#bicho");if(!svg||!card)return;
const NS="http://www.w3.org/2000/svg";
const grupo=(pai,html,antes=null)=>{const g=document.createElementNS(NS,"g");g.innerHTML=html;g.style.pointerEvents="none";pai.insertBefore(g,antes);return g};
document.head.insertAdjacentHTML("beforeend",`<style>
#qt .gota{animation:cai .8s linear infinite}@keyframes cai{from{transform:translateY(-24px)}to{transform:translateY(24px)}}
#qt .pisca{animation:pisca 2.4s ease-in-out infinite}@keyframes pisca{50%{opacity:.35}}
#bicho.chovendo .ceu:not(circle){fill:#9aa9c4}#bicho.chovendo[data-ceu=noite] .ceu{fill:#343257}#bicho.chovendo .sol,#bicho.chovendo .lua{display:none}
@media(prefers-reduced-motion:reduce){#qt .gota,#qt .pisca{animation:none}}
</style>`);

// chuva: desenhada por dentro do vidro, atrás da moldura
const janela=svg.querySelector(".janela"),moldura=janela?.querySelector("path");
let chuva=null;
if(moldura){
  let gotas="";for(let i=0;i<30;i++){const x=44+(i*23)%62,y=(i*17)%72-4;gotas+=`<path class="gota" style="animation-delay:-${(i%8)/10}s" d="M${x} ${y}l-2 8" stroke="#eef6ff" stroke-width="1.6" stroke-linecap="round" fill="none"/>`}
  chuva=grupo(moldura.parentNode,`<clipPath id="vidro"><rect x="40" y="20" width="68" height="48" rx="4"/></clipPath><g clip-path="url(#vidro)">${gotas}</g>`,moldura);
  chuva.style.display="none";
}

// enfeites
const L='stroke="#8a5a62" stroke-width="1.2" stroke-linejoin="round"';
const lampadas=[[55,84],[80,73],[105,62],[130,49],[155,35],[180,23],[205,36],[230,49],[255,62],[280,74],[305,86]].map(([x,y],i)=>`<circle class="pisca" style="animation-delay:-${(i%3)*.8}s" cx="${x}" cy="${y+9}" r="4" fill="${["#ff6b6b","#ffd66b","#6fcf97"][i%3]}" ${L}/>`).join("");
const balao=(x,y,c)=>`<path d="M${x} ${y+14}q-6 16 2 34" fill="none" ${L}/><ellipse cx="${x}" cy="${y}" rx="11" ry="14" fill="${c}" ${L}/>`;
const abobora=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="#ff9a3d" ${L}/><ellipse cx="${x}" cy="${y}" rx="${r*.45}" ry="${r*.8}" fill="none" ${L}/><path d="M${x} ${y-r*.8}q0-6 5-7" fill="none" stroke="#5d8a4a" stroke-width="3" stroke-linecap="round"/><path d="M${x-r*.5} ${y-r*.2}l3-4 3 4zM${x+r*.2} ${y-r*.2}l3-4 3 4zM${x-r*.45} ${y+r*.25}q${r*.45} ${r*.35} ${r*.9} 0z" fill="#5a3320"/>`;
const morcego=(x,y)=>`<path d="M${x} ${y}q-7-8-18-2q6 1 6 7q6-4 12 2q6-6 12-2q0-6 6-7q-11-6-18 2z" fill="#4b3a5c"/>`;
const FESTAS={
  natal:{fala:"Feliz Natal! Enfeitei o nosso cantinho 🎄",desenho:lampadas+
    `<rect x="287" y="212" width="8" height="12" fill="#9b6b4a" ${L}/><path d="M291 140l-17 28h8l-20 25h11l-22 23h80l-22-23h11l-20-25h8z" fill="#5fae7a" ${L}/><path d="M291 128l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd66b" ${L}/>`+
    [[283,166,"#ff6b6b"],[299,182,"#ffd66b"],[276,194,"#fff"],[305,205,"#ff9ebb"],[268,210,"#ffd66b"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}" ${L}/>`).join("")+
    `<rect x="247" y="218" width="20" height="16" fill="#e86b7f" ${L}/><path d="M257 218v16M247 226h20" stroke="#fff" stroke-width="3"/>`},
  halloween:{fala:"Buu! Hoje o cantinho está de Halloween 🎃",desenho:morcego(95,48)+morcego(226,26)+morcego(303,66)+abobora(292,206,20)+abobora(262,224,13)+abobora(70,208,15)},
  niver:{fala:"Feliz aniversário! Hoje o dia é seu 🎂",desenho:balao(52,100,"#ff9ebb")+balao(72,80,"#c3b0f2")+balao(308,104,"#ffd66b")+balao(290,86,"#9fd8c0")+
    `<ellipse cx="284" cy="230" rx="32" ry="8" fill="#fff" ${L}/><path d="M258 207v22q26 10 52 0v-22z" fill="#ffc7da" ${L}/><ellipse cx="284" cy="207" rx="26" ry="8" fill="#fff0f5" ${L}/><path d="M284 205v-17" stroke="#7fb8ff" stroke-width="4"/><path class="pisca" d="M284 174q7 9 0 13q-7-4 0-13z" fill="#ffb23d"/>`}
};
const festaDeHoje=()=>{const a=new Date(),m=a.getMonth()+1,d=a.getDate();return m===12&&d<=26?"natal":m===10&&d>=25?"halloween":m===9&&d===13?"niver":""};
let enfeite=null,atual=null,avisouChuva=false,avisouFesta="";
function atualizar(){
  const f=festaDeHoje();
  if(f!==atual){enfeite?.remove();enfeite=f?grupo(svg,FESTAS[f].desenho):null;atual=f}
  let c=null;try{c=JSON.parse(localStorage.getItem("clima"))}catch(e){}
  const chove=!!c&&Date.now()-c.em<72e5&&(c.cod>=51&&c.cod<=67||c.cod>=80&&c.cod<=82||c.cod>=95);
  card.classList.toggle("chovendo",chove);if(chuva)chuva.style.display=chove?"":"none";
  if(!chove)avisouChuva=false;
  if(!pronto||document.hidden)return;
  if(f&&avisouFesta!==f){avisouFesta=f;reagir("feliz",FESTAS[f].fala,"✨","pula")}
  else if(chove&&!avisouChuva){avisouChuva=true;reagir("calma","Está chovendo em BH. Se for sair, leva o guarda-chuva ☔","☔","pula")}
}
atualizar();setTimeout(atualizar,2500);setInterval(atualizar,10000);
})();

// ── Clima como etiqueta no quarto ──
(()=>{
const card=document.querySelector("#bicho"),clima=document.querySelector("#clima");if(!card||!clima)return;
document.head.insertAdjacentHTML("beforeend","<style>#clima{display:none!important}#cl-chip{position:absolute;top:56px;left:10px;display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:var(--card);color:var(--ink);font-size:.8rem;font-weight:800;box-shadow:0 3px 10px rgba(94,59,55,.12);pointer-events:none}#cl-chip svg{width:1.1em;height:1.1em}</style>");
const chip=document.createElement("div");chip.id="cl-chip";card.append(chip);
const copiar=()=>{const t=(document.querySelector("#cl-temp")?.textContent||"").replace("·","").trim();chip.hidden=!t;const html=(document.querySelector("#cl-ic")?.innerHTML||"")+"<span>"+t.replace(/[<>&]/g,"")+"</span>";if(chip.innerHTML!==html)chip.innerHTML=html};
new MutationObserver(copiar).observe(clima,{subtree:true,childList:true,characterData:true});copiar();
})();

// ── Progresso: três partes (Agenda, Bem-estar, Gastos) e formulários recolhidos ──
(()=>{
const aba=document.querySelector('[data-tab="progresso"]');if(!aba)return;
const $$=id=>aba.querySelector("#"+id),filhos=[...aba.children];
const cartao=id=>filhos.find(c=>c.querySelector("#"+id));
const titulo=c=>c?.previousElementSibling?.classList.contains("sec-head")?c.previousElementSibling:null;
const tarefas=cartao("ft"),gastos=cartao("fg"),agenda=cartao("fa");
const partes={agenda:[agenda,titulo(tarefas),tarefas],bem:[cartao("week-pct"),cartao("fh"),cartao("mood-cal")],gastos:[titulo(gastos),gastos]};
if(Object.values(partes).flat().some(x=>!x))return;
document.head.insertAdjacentHTML("beforeend",`<style>[data-tab=progresso] .fora,[data-tab=progresso] form.fechado{display:none!important}#pg-abas{display:flex;gap:8px;margin:0 0 14px}#pg-abas button{flex:1}.pg-novo{width:100%;margin-top:10px}</style>`);
const barra=document.createElement("div");barra.id="pg-abas";barra.className="linha";
filhos[0].after(barra);
// o progresso da semana vem primeiro em Bem-estar
partes.bem[1].before(partes.bem[0]);
const mostrar=k=>{for(const [n,l] of Object.entries(partes))l.forEach(c=>c.classList.toggle("fora",n!==k));[...barra.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))};
for(const [k,n] of [["agenda","Agenda"],["bem","Bem-estar"],["gastos","Gastos"]]){
  const b=document.createElement("button");b.type="button";b.dataset.k=k;b.textContent=n;b.onclick=()=>mostrar(k);barra.append(b);
}
const fechos={};
for(const [id,nome] of [["fa","Adicionar na agenda"],["fh","Novo hábito"],["ft","Nova tarefa"],["fg","Anotar gasto"]]){
  const f=$$(id);if(!f)continue;
  const b=document.createElement("button");b.type="button";b.className="btn btn-soft pg-novo";
  const abrir=sim=>{f.classList.toggle("fechado",!sim);b.textContent=sim?"✕ Fechar":"+ "+nome;b.setAttribute("aria-expanded",sim)};
  b.onclick=()=>abrir(f.classList.contains("fechado"));
  f.before(b);abrir(false);
  f.addEventListener("submit",()=>setTimeout(()=>{const campo=f.querySelector("input[type=text],input:not([type])");if(!campo||!campo.value)abrir(false)},100));
  fechos[id]=abrir;
}
// ao tocar em Editar (ou vir do resumo), o formulário preenchido precisa estar à vista
aba.addEventListener("click",e=>{const b=e.target.closest("[data-a=ed]");if(b)fechos.fa?.(true)},true);
mostrar("agenda");
})();

// ── Diário: três partes (Escrever, Memórias, Ajustes) e pergunta do dia ──
(()=>{
const trava=document.querySelector("#trava"),aba=trava?.parentElement;if(!aba)return;
const filhos=[...aba.children],bloco=id=>filhos.find(c=>c.id===id||c.querySelector("#"+id));
const notas=filhos.find(c=>c.querySelector('[data-i="notas"]'));
const memoria=bloco("fme"),senha=bloco("fs"),linha=bloco("nova");
const partes={escrever:[linha,bloco("editor"),bloco("busca"),bloco("neste"),bloco("historico"),notas],memorias:[memoria],ajustes:[senha,bloco("exportar")]};
if(Object.values(partes).flat().some(x=>!x))return;
document.head.insertAdjacentHTML("beforeend",`<style>.dg .fora,.dg form.fechado{display:none!important}#dg-abas{display:flex;gap:8px;margin:0 0 14px}#dg-abas button{flex:1}#trava:not([hidden])~#dg-abas,#trava:not([hidden])~#dg-pergunta{display:none}#dg-pergunta{text-align:center;margin:0 0 12px}</style>`);
aba.classList.add("dg");
const barra=document.createElement("div");barra.id="dg-abas";barra.className="linha";linha.before(barra);
const PERGUNTAS=["O que você desenharia sobre hoje?","Qual foi a parte mais tranquila do dia?","Que som você gostou de ouvir?","O que te deixou curiosa?","Se hoje tivesse uma cor, qual seria?","Que bicho combina com o seu dia, e por quê?","O que você quer lembrar daqui a um mês?","Qual foi uma coisa pequena que deu certo?","O que ocupou mais a sua cabeça hoje?","O que te deu conforto?","Do que você precisou e não teve?","Que assunto você passaria horas explicando?","Qual cena você gostaria de animar?","O que foi barulhento demais hoje?","O que você faria de novo?","Que cheiro ou sabor marcou o dia?","Alguém foi gentil com você? Como foi?","Em que você foi gentil com você?","O que pode ficar para amanhã?","Qual foi a coisa mais bonita que você viu?","O que você aprendeu sem querer?","Como está o seu corpo agora?","Qual personagem teria entendido o seu dia?","O que te faria sorrir amanhã?","Que lugar você visitaria na imaginação?","O que você criou ou quer criar?","Qual foi o momento mais difícil, e o que ajudou?","Do que você está com saudade?","O que você diria para você de manhã?","Se pudesse repetir um minuto de hoje, qual seria?"];
const p=document.createElement("p");p.id="dg-pergunta";p.className="soft";
const d=new Date(),diaDoAno=Math.floor((d-new Date(d.getFullYear(),0,1))/864e5);
let i=diaDoAno%PERGUNTAS.length;
const texto=document.createElement("button");texto.type="button";texto.className="sec-link";
const outra=document.createElement("button");outra.type="button";outra.className="sec-link";outra.textContent="↻ outra";
const escreve=()=>texto.textContent="💭 "+PERGUNTAS[i];
outra.onclick=()=>{i=(i+1)%PERGUNTAS.length;escreve()};
// tocar na pergunta abre uma entrada nova, com ela como dica no campo
texto.onclick=()=>{document.querySelector("#nova").click();const c=document.querySelector("#ed-texto");if(c&&!c.value)c.placeholder=PERGUNTAS[i]};
escreve();p.append(texto,outra);linha.before(p);
const mostrar=k=>{for(const [n,l] of Object.entries(partes))l.forEach(c=>c.classList.toggle("fora",n!==k));p.classList.toggle("fora",k!=="escrever");[...barra.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))};
for(const [k,n] of [["escrever","Escrever"],["memorias","Memórias"],["ajustes","Ajustes"]]){
  const b=document.createElement("button");b.type="button";b.dataset.k=k;b.textContent=n;b.onclick=()=>mostrar(k);barra.append(b);
}
const f=document.querySelector("#fme"),novo=document.createElement("button");novo.type="button";novo.className="btn btn-soft";novo.style.cssText="width:100%;margin-top:10px";
const abrir=sim=>{f.classList.toggle("fechado",!sim);novo.textContent=sim?"✕ Fechar":"+ Nova memória";novo.setAttribute("aria-expanded",sim)};
novo.onclick=()=>abrir(f.classList.contains("fechado"));f.before(novo);abrir(false);
// se uma entrada for aberta de outro lugar do app, mostra a parte de escrever
const editor=document.querySelector("#editor");
new MutationObserver(()=>{if(!editor.hidden)mostrar("escrever")}).observe(editor,{attributes:true,attributeFilter:["hidden"]});
mostrar("escrever");
})();

// ── Rotina: mais contraste, botões grandes e atalho no Início ──
(()=>{
const aba=document.querySelector('[data-tab="rotina"]');if(!aba)return;
const r='[data-tab="rotina"]';
document.head.insertAdjacentHTML("beforeend",`<style>
${r} .card{border:2px solid var(--pink-light);box-shadow:0 6px 18px rgba(94,59,55,.12)}
${r} #rotina-list .step-item,${r} #rem-list .step-item{padding:14px 0;gap:12px}
${r} .step-txt b{font-size:1.05rem;color:var(--ink)}
${r} .step-txt span{font-size:.88rem;font-weight:800;color:var(--ink)}
${r} .step-txt.done b{text-decoration:none;opacity:1}
${r} .step-txt.done span::after{content:" · feito ✓";color:var(--mint-ink)}
${r} .step-num{width:34px;height:34px;font-size:.9rem}
${r} .step-item{gap:6px!important}
${r} .step-item button{min-width:40px;min-height:44px;color:var(--ink);font-size:1.15rem}
${r} .chk-btn{border:2px solid var(--cacau,#5e3b37);border-radius:50%;flex:none;width:44px;height:44px}
${r} .chk-btn.on{background:var(--cacau,#5e3b37);border-color:var(--cacau,#5e3b37);color:#fff}
${r} #menos,${r} #mais{flex:1;min-height:46px;font-size:.95rem;border:2px solid var(--pink-light);color:var(--ink)}
${r} #agua-txt{color:var(--ink);font-weight:800}
${r} form.fechado{display:none!important}
#rt-atalho{width:100%;margin:0 0 14px;background:var(--cacau,#5e3b37);color:#fff;padding:15px;font-size:1rem}
</style>`);
for(const [id,nome] of [["fr","Adicionar passo"],["fm","Adicionar remédio"]]){
  const f=aba.querySelector("#"+id);if(!f)continue;
  const b=document.createElement("button");b.type="button";b.className="btn btn-soft";b.style.width="100%";
  const abrir=sim=>{f.classList.toggle("fechado",!sim);b.textContent=sim?"✕ Fechar":"+ "+nome;b.setAttribute("aria-expanded",sim)};
  b.onclick=()=>abrir(f.classList.contains("fechado"));f.before(b);abrir(false);
  f.addEventListener("submit",()=>setTimeout(()=>abrir(false),100));
}
// o título do cartão repetia o botão
aba.querySelector("#fr")?.closest(".card").querySelector(":scope>b")?.remove();
const bicho=document.querySelector("#bicho");
if(bicho){const a=document.createElement("button");a.type="button";a.id="rt-atalho";a.className="btn";a.textContent="🌷 Minha rotina";a.onclick=()=>go("rotina");(bicho.closest("[data-bloco]")||bicho).after(a)}
})();

// ── Bem-estar mais fofo: carinhas simples por emoção e resumo do mês ──
(()=>{
const cal=document.querySelector("#mood-cal"),graf=document.querySelector("#hum-graf");if(!cal||!graf)return;
const boca={bem:"<path d='M13 22q7 9 14 0z' fill='#5e3b37'/>",ok:"<path d='M14 23q6 5 12 0' fill='none'/>",neutro:"<path d='M14 25h12' fill='none'/>",cansado:"<ellipse cx='20' cy='25' rx='3' ry='3.500' fill='#5e3b37'/>",triste:"<path d='M14 28q6-7 12 0' fill='none'/>",cheio:"<path d='M13 26q3.500-5 7 0t7 0' fill='none'/>"};
const olhos={neutro:"<circle cx='13' cy='16' r='2.2' fill='#5e3b37'/><circle cx='27' cy='16' r='2.2' fill='#5e3b37'/>",triste:"<circle cx='13' cy='17' r='2.2' fill='#5e3b37'/><circle cx='27' cy='17' r='2.2' fill='#5e3b37'/><path d='M29 21q3 4 0 5q-3-1 0-5z' fill='#7fb8ee' stroke='none'/>",bem:"<path d='M10 17q3-5 6 0M24 17q3-5 6 0' fill='none'/>",ok:"<circle cx='13' cy='16' r='2.200' fill='#5e3b37'/><circle cx='27' cy='16' r='2.200' fill='#5e3b37'/>",cansado:"<path d='M10 16h6M24 16h6' fill='none'/>",cheio:"<path d='M10 13l6 3-6 3M30 13l-6 3 6 3' fill='none'/>"};
const cor={bem:"#ffc2d4",ok:"#d8ccff",neutro:"#e4ded8",cansado:"#ffe3a8",triste:"#bcc6f2",cheio:"#bfe0fb"};
const nome={bem:"Feliz",ok:"Calma",cansado:"Cansaço",cheio:"Sobrecarga",neutro:"Neutra",triste:"Triste"};
const face=k=>"url(\"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' stroke='#5e3b37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='20' cy='20' r='18' fill='${cor[k]}'/><circle cx='9' cy='23' r='3' fill='#ff8fb0' opacity='.6' stroke='none'/><circle cx='31' cy='23' r='3' fill='#ff8fb0' opacity='.6' stroke='none'/>${olhos[k]}${boca[k]}</svg>`)+"\")";
let css=`#mood-cal .mood-day{border-radius:50%;aspect-ratio:1;position:relative;border:2px dashed var(--pink-light);background-color:transparent}
#mood-cal .mood-day:empty{border:0}
#hum-graf,#hum-graf+*{display:none!important}
#hum-bolhas{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;margin-top:8px}
#hum-bolhas div{flex:1;font-size:.74rem;font-weight:800;color:var(--soft)}
#hum-bolhas i{display:block;width:48px;height:48px;margin:0 auto 4px;background-size:contain;background-repeat:no-repeat}
#hum-bolhas b{display:block;font-size:1.1rem;color:var(--ink)}
[data-tab=progresso] .week-prog-card,[data-tab=progresso] #pg-abas~.card{border:2px solid var(--pink-light);border-radius:28px}
#week-bar{background:repeating-linear-gradient(45deg,#ff9ebb 0 10px,#ffc2d4 10px 20px)!important}
.mood-legend{display:none!important}`;
for(const k in cor)css+=`#mood-cal .mood-day.m-${k}{border:0;color:transparent;background:${face(k)} center/100% no-repeat!important}`;
document.head.insertAdjacentHTML("beforeend",`<style>${css}</style>`);
const bolhas=document.createElement("div");bolhas.id="hum-bolhas";
graf.before(bolhas);
const contar=()=>{const html=Object.keys(cor).map(k=>{const n=cal.querySelectorAll(".m-"+k).length;return `<div><i></i><b>${n}</b>${nome[k]}</div>`}).join("");
  if(bolhas.dataset.v===html)return;bolhas.dataset.v=html;bolhas.innerHTML=html;
  [...bolhas.querySelectorAll("i")].forEach((i,x)=>i.style.backgroundImage=face(Object.keys(cor)[x]))};
new MutationObserver(contar).observe(cal,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});contar();
})();
