(()=>{
const q=s=>s.trim().split("\n");
const soc=q(`
Sociologia estuda como as pessoas vivem juntas: regras, grupos, instituições e desigualdades.
Auguste Comte popularizou a palavra “sociologia” no século XIX.
Para Durkheim, um fato social existe fora de cada pessoa e exerce pressão sobre ela.
Durkheim chamou de anomia o enfraquecimento das regras que orientam a sociedade.
Solidariedade mecânica, em Durkheim, une pessoas pela semelhança.
Solidariedade orgânica, em Durkheim, une pessoas que dependem de funções diferentes.
Max Weber buscava compreender o sentido que as pessoas dão às próprias ações.
Weber descreveu três tipos de dominação legítima: tradicional, carismática e racional-legal.
Para Weber, a burocracia se baseia em regras escritas, cargos e hierarquia.
Marx via a história marcada por conflitos entre classes sociais.
Mais-valia, para Marx, é o valor produzido pelo trabalhador além do que recebe em salário.
Alienação, em Marx, é o trabalhador se sentir separado do que produz.
Socialização é o processo de aprender os costumes e regras de um grupo.
A família costuma ser o primeiro espaço de socialização; a escola amplia esse mundo.
Cultura inclui língua, crenças, comidas, festas, técnicas e modos de agir.
Etnocentrismo é julgar outra cultura usando a própria como medida.
Relativismo cultural propõe entender um costume dentro do contexto dele.
Bourdieu chamou de capital cultural os saberes e hábitos que abrem portas.
Habitus, em Bourdieu, são disposições aprendidas que guiam gostos e escolhas.
Capital social são as redes de contato e confiança de uma pessoa ou grupo.
Goffman comparou a vida social a um teatro, com papéis, palco e bastidores.
Estigma, para Goffman, é uma marca social que desvaloriza alguém.
Simmel estudou como a vida nas metrópoles muda a sensibilidade das pessoas.
Harriet Martineau foi uma pioneira da observação sociológica no século XIX.
W. E. B. Du Bois fez estudos pioneiros sobre racismo e a população negra nos EUA.
Florestan Fernandes analisou a integração do negro na sociedade de classes no Brasil.
Gilberto Freyre escreveu Casa-Grande & Senzala, publicado em 1933.
Sérgio Buarque de Holanda discutiu o “homem cordial” em Raízes do Brasil.
Lélia Gonzalez pensou juntos o racismo e o sexismo no Brasil.
Darcy Ribeiro refletiu sobre a formação em O povo brasileiro.
Zygmunt Bauman usou a ideia de modernidade líquida para falar de laços instáveis.
Mobilidade social é a mudança de posição de alguém ou de um grupo na sociedade.
Instituições como escola, família e Estado organizam parte da vida coletiva.
Movimentos sociais reúnem pessoas para buscar ou impedir mudanças.
O IBGE faz o Censo, um grande retrato da população brasileira.
O índice de Gini mede desigualdade: quanto mais perto de 1, mais desigual.
O IDH considera saúde, educação e renda.
Urbanização é o aumento da proporção de pessoas vivendo em cidades.
Gentrificação é a valorização de um bairro que acaba afastando antigos moradores.
Controle social acontece por leis e também por olhares, elogios e críticas.
Norbert Elias mostrou que até as boas maneiras têm história e mudam com o tempo.
Marcel Mauss estudou a dádiva: presentes criam laços e obrigações de retribuir.
Margaret Mead comparou como diferentes culturas vivem a adolescência.
Lévi-Strauss viveu e pesquisou no Brasil nos anos 1930.
Howard Becker mostrou que o desvio também depende de quem rotula.
Robert Merton chamou de profecia autorrealizável a crença que acaba se cumprindo.
C. Wright Mills chamou de imaginação sociológica ligar a vida pessoal à história.
Hannah Arendt refletiu sobre como pessoas comuns podem participar de grandes males.
Foucault estudou como instituições vigiam e disciplinam as pessoas.
Um papel social é o comportamento esperado de quem ocupa certa posição.
Status atribuído vem do nascimento; status adquirido é conquistado ao longo da vida.
Grupos primários têm laços próximos, como família e amigos íntimos.
Grupos secundários são mais formais, como muitas relações de trabalho.
Estratificação é a divisão da sociedade em camadas com acessos diferentes.
Ritos de passagem, como formaturas, marcam mudanças de fase na vida.
Preconceito é um julgamento prévio; discriminação é a ação que trata desigualmente.
Cidadania envolve direitos civis, políticos e sociais.
No Brasil, o voto feminino foi reconhecido em 1932.
A Lei Áurea, de 1888, aboliu a escravidão sem garantir terra nem escola aos libertos.
A Constituição de 1988 criou a base do SUS.
A observação participante é quando o pesquisador convive com o grupo estudado.
Indústria cultural, para Adorno e Horkheimer, é a cultura produzida como mercadoria.
Divisão sexual do trabalho é a separação de tarefas atribuídas a homens e mulheres.
Trabalho de cuidado, muitas vezes sem pagamento, sustenta boa parte da vida social.
Segregação urbana é a separação de grupos sociais em áreas diferentes da cidade.`);
const nat=q(`
O trovão é o som do ar que se expande depressa, aquecido pelo raio.
Vemos o relâmpago antes do trovão porque a luz é muito mais rápida que o som.
Conte os segundos entre clarão e trovão e divida por 3: é a distância aproximada em km.
Um raio pode cair mais de uma vez no mesmo lugar.
O arco-íris surge quando a luz se refrata e reflete em gotas de água.
No arco-íris duplo, o segundo arco tem as cores invertidas.
Visto de um avião, um arco-íris pode formar um círculo completo.
O céu é azul porque o ar espalha mais a luz azul do que a vermelha.
Auroras surgem quando partículas vindas do Sol atingem gases da alta atmosfera.
Auroras no hemisfério sul se chamam auroras austrais.
Neblina é como uma nuvem encostada no chão.
Uma nuvem grande pode carregar centenas de toneladas de água em gotículas.
Cumulonimbus é a nuvem típica das tempestades.
Granizo se forma quando correntes de ar mantêm o gelo subindo e descendo na nuvem.
Flocos de neve costumam ter simetria de seis lados.
O orvalho aparece quando o vapor condensa em superfícies frias.
Vento é ar em movimento, causado por diferenças de pressão.
Furacão, tufão e ciclone tropical são nomes do mesmo tipo de fenômeno.
O olho do furacão costuma ser uma área relativamente calma.
No hemisfério sul, os ciclones giram no sentido horário.
Tornados são bem menores que furacões, mas podem ter ventos muito fortes.
Em 2004, o Catarina atingiu o Sul do Brasil com força de furacão.
A maioria dos terremotos acontece nos limites das placas tectônicas.
Um tsunami pode viajar em mar aberto tão rápido quanto um avião.
O mar recuar de repente pode ser sinal de tsunami: é hora de ir para um lugar alto.
Magma é a rocha derretida abaixo da superfície; fora dela, chama-se lava.
As marés são causadas principalmente pela gravidade da Lua, com ajuda do Sol.
Estações do ano existem por causa da inclinação do eixo da Terra.
No solstício de dezembro começa o verão no hemisfério sul.
Eclipse solar ocorre quando a Lua passa entre o Sol e a Terra.
Eclipse lunar ocorre quando a Terra faz sombra na Lua.
Na lua cheia de um eclipse total, a Lua pode ficar avermelhada.
Estrelas cadentes são meteoros: partículas que brilham ao atravessar a atmosfera.
El Niño é o aquecimento anormal das águas do Pacífico equatorial.
La Niña é o resfriamento anormal dessas mesmas águas.
A pororoca é o encontro barulhento da maré com rios da Amazônia.
Os “rios voadores” levam umidade da Amazônia para outras regiões.
A bioluminescência faz alguns seres vivos produzirem a própria luz.
Sumidouros podem se abrir quando a água dissolve rochas como o calcário.
Gêiseres lançam água fervente aquecida pelo calor do interior da Terra.
O raio pode aquecer o ar a temperaturas maiores que a da superfície do Sol.
A Lua se afasta da Terra alguns centímetros por ano.
Nuvens lenticulares parecem discos e costumam surgir perto de montanhas.
O fogo de santelmo é um brilho elétrico que aparece em pontas durante tempestades.
Um halo ao redor do Sol vem da luz atravessando cristais de gelo.
Miragens acontecem quando a luz se curva em camadas de ar com temperaturas diferentes.
Ilhas de calor deixam os centros urbanos mais quentes que o entorno.
A chuva orográfica se forma quando o ar úmido sobe ao encontrar montanhas.
Inversão térmica pode prender a poluição perto do chão.
O Círculo de Fogo do Pacífico concentra muitos vulcões e terremotos.
A Islândia fica sobre o encontro de placas que estão se afastando.
Estalactites descem do teto das cavernas; estalagmites crescem do chão.
Icebergs deixam a maior parte do volume escondida debaixo da água.
O gelo flutua porque é menos denso que a água líquida.
A maré vermelha é uma proliferação de microalgas que pode ser tóxica.
No Encontro das Águas, os rios Negro e Solimões correm lado a lado sem se misturar logo.
Ressaca é a chegada de ondas fortes à costa, comum com ventos intensos.
Vaga-lumes produzem luz por uma reação química no próprio corpo.
O efeito estufa natural mantém a Terra quente o bastante para a vida.
Acima dos círculos polares há dias em que o Sol não se põe no verão.
Monções são ventos que mudam de direção conforme a estação.
La Niña e El Niño podem mudar o regime de chuvas no Brasil.
Uma supercélula é uma tempestade com corrente de ar ascendente em rotação.
Trombas d’água são colunas de vento girando sobre rios, lagos ou mar.
O som do trovão ronca porque chega de vários pontos do raio em momentos diferentes.`);
const animais=q(`
Polvos têm três corações.
O sangue dos polvos é azulado.
A maior parte dos neurônios do polvo fica nos braços.
Muitos polvos mudam de cor e textura para se camuflar.
A baleia-azul é o maior animal conhecido que já existiu.
Baleias são mamíferos e respiram ar.
As baleias-jubarte cantam canções longas e complexas.
O cachalote tem o maior cérebro entre os animais.
O narval tem uma presa longa que na verdade é um dente.
Golfinhos dormem com metade do cérebro de cada vez.
Golfinhos usam assobios que funcionam quase como nomes.
Orcas são da família dos golfinhos.
Grupos de orcas podem ter “sotaques” próprios.
Lontras-marinhas às vezes dormem de mãos dadas.
Lontras-marinhas usam pedras para abrir conchas.
O peixe-boi é um parente distante do elefante.
No cavalo-marinho, é o macho que carrega os filhotes.
O peixe-palhaço vive entre os tentáculos das anêmonas.
Os peixes-palhaço podem mudar de macho para fêmea.
Tubarões têm esqueleto de cartilagem.
O tubarão-baleia é o maior peixe e se alimenta principalmente de plâncton.
Tubarões trocam de dentes muitas vezes na vida.
A água-viva não tem cérebro.
Estrelas-do-mar podem regenerar braços.
A estrela-do-mar pode pôr o estômago para fora para comer.
Corais são animais, não plantas.
Esponjas também são animais, mesmo sem músculos nem nervos.
O poraquê, da Amazônia, produz choques elétricos.
O pirarucu precisa subir à superfície para respirar.
O boto-cor-de-rosa vive em rios da Amazônia.
O axolote consegue regenerar patas.
Sapos absorvem água pela pele.
Girinos viram sapos por metamorfose.
Algumas pererecas têm discos nos dedos que ajudam a escalar.
Sapos-ponta-de-flecha usam cores vivas para avisar que são tóxicos.
Cobras sentem cheiros com a ajuda da língua.
Cobras não têm pálpebras.
Camaleões movem um olho independente do outro.
Muitas lagartixas andam em paredes graças a pelos minúsculos nos dedos.
Algumas lagartixas soltam a cauda para escapar.
Em várias tartarugas, a temperatura do ninho define o sexo dos filhotes.
O casco da tartaruga faz parte do esqueleto dela.
Tartarugas-marinhas costumam voltar à região onde nasceram para desovar.
Crocodilos carregam filhotes com cuidado dentro da boca.
O dragão-de-komodo é o maior lagarto vivo.
Aves são descendentes de dinossauros.
O beija-flor consegue voar para trás.
O coração de um beija-flor pode passar de mil batidas por minuto.
O avestruz é a maior ave viva.
O avestruz não enfia a cabeça na areia para se esconder.
Pinguins são aves que não voam, mas nadam muito bem.
O pinguim-imperador macho choca o ovo sobre os pés.
Alguns pinguins oferecem pedrinhas ao parceiro.
Flamingos ficam rosados por causa dos pigmentos da comida.
Flamingos comem com a cabeça de ponta-cabeça.
Corujas conseguem girar a cabeça cerca de 270 graus.
As penas das corujas ajudam a voar em silêncio.
Corvos sabem usar ferramentas.
Corvos conseguem reconhecer rostos humanos.
Papagaios podem imitar a fala humana.
O joão-de-barro constrói o ninho com barro.
O sabiá-laranjeira é a ave-símbolo do Brasil.
O tucano usa o bico para ajudar a controlar a temperatura do corpo.
A araponga-da-amazônia tem um dos cantos mais altos já medidos em aves.
O falcão-peregrino é um dos animais mais rápidos em mergulho.
A andorinha-do-ártico migra entre o Ártico e a Antártida.
O albatroz-errante tem uma das maiores envergaduras entre as aves.
Pombos conseguem encontrar o caminho de casa a grandes distâncias.
O quiuí põe um ovo enorme para o tamanho do corpo.
O pica-pau tem língua muito comprida para pegar insetos.
Patos têm penas impermeabilizadas por uma espécie de óleo.
Gansos voam em V para poupar energia.
O pavão macho exibe a cauda para atrair a fêmea.
O pássaro-lira imita sons do ambiente.
Abelhas fazem uma dança para indicar onde há flores.
Uma colmeia costuma ter uma única rainha.
O Brasil tem muitas espécies de abelhas sem ferrão.
Só as fêmeas das abelhas têm ferrão.
Formigas se comunicam muito por cheiros.
Saúvas cultivam fungos para se alimentar.
Cupins constroem ninhos com ventilação natural.
As borboletas sentem sabores com as patas.
A lagarta se transforma em borboleta dentro da crisálida.
As borboletas-monarcas fazem longas migrações.
Libélulas conseguem pairar e voar para trás.
Joaninhas comem pulgões.
Grilos cantam esfregando as asas.
Cigarras podem passar anos embaixo da terra.
Os mosquitos que picam são as fêmeas.
O bicho-pau se disfarça de galho.
O louva-a-deus consegue girar a cabeça para olhar ao redor.
Aranhas não são insetos: têm oito patas.
A seda de aranha é muito resistente para o seu peso.
Caracóis têm milhares de dentes minúsculos.
Minhocas respiram pela pele.
Minhocas ajudam a arejar o solo.
Tardígrados sobrevivem a condições extremas quando ficam desidratados.
O ornitorrinco é um mamífero que põe ovos.
O ornitorrinco macho tem um esporão com veneno.
Cangurus recém-nascidos terminam de crescer na bolsa.
Coalas comem principalmente folhas de eucalipto.
Coalas dormem boa parte do dia.
O vombate faz cocô em formato de cubo.
Morcegos são os únicos mamíferos com voo verdadeiro.
Muitos morcegos se orientam por ecos.
Morcegos ajudam a polinizar plantas e espalhar sementes.
Elefantes usam a tromba para cheirar, beber e pegar coisas.
Elefantes se comunicam com sons graves que nem ouvimos.
Manadas de elefantes costumam ser lideradas por uma fêmea.
A girafa tem sete vértebras no pescoço, como nós.
A língua da girafa é escura e muito comprida.
As manchas de cada girafa formam um padrão único.
As listras de cada zebra são diferentes.
Hipopótamos produzem uma secreção avermelhada que protege a pele.
Os parentes vivos mais próximos dos hipopótamos são as baleias.
O chifre do rinoceronte é feito de queratina.
Leões costumam viver em grupos, diferente da maioria dos felinos.
As leoas fazem boa parte das caçadas.
O tigre tem listras também na pele.
A onça-pintada é o maior felino das Américas.
Onças nadam muito bem.
O guepardo é o animal terrestre mais rápido em corridas curtas.
Gatos têm um órgão no céu da boca que ajuda a analisar cheiros.
Os bigodes dos gatos ajudam a perceber o espaço.
O focinho de cada cachorro tem um desenho único.
Cachorros têm um olfato muito mais apurado que o nosso.
Lobos usam uivos para se comunicar à distância.
O lobo-guará é o maior canídeo da América do Sul.
A raposa-do-ártico muda a cor da pelagem conforme a estação.
A pele do urso-polar é preta por baixo dos pelos.
O panda-gigante come principalmente bambu.
O panda-vermelho usa a cauda peluda para se aquecer.
Preguiças se movem devagar para economizar energia.
Preguiças nadam melhor do que andam.
O tamanduá-bandeira não tem dentes.
Alguns tatus se enrolam como uma bolinha, como o tatu-bola.
A capivara é o maior roedor do mundo.
Capivaras vivem em grupos e gostam de água.
Castores constroem barragens.
Os dentes dos coelhos crescem a vida toda.
Coelhos dão pulinhos torcendo o corpo quando estão animados.
Os olhos laterais dos coelhos dão um campo de visão bem amplo.
Esquilos esquecem algumas sementes enterradas, que podem brotar.
Ouriços se enrolam para se proteger.
Ratos emitem sons parecidos com risadas quando recebem cócegas.
Vacas formam amizades dentro do rebanho.
Ovelhas conseguem reconhecer rostos.
Cavalos podem cochilar em pé.
Camelos guardam gordura, e não água, nas corcovas.
O mico-leão-dourado vive na Mata Atlântica.
Chimpanzés usam gravetos para pegar cupins.
Gorilas constroem ninhos para dormir.
`);
const psic=q(`
A psicologia estuda o comportamento e os processos mentais.
Wilhelm Wundt abriu um famoso laboratório de psicologia em Leipzig, em 1879.
William James comparou a consciência a um fluxo, como um rio.
Freud deu ao inconsciente um papel central na psicanálise.
Jung propôs a ideia de um inconsciente coletivo.
Piaget estudou como o pensamento das crianças se desenvolve.
Vygotsky destacou o papel da interação social na aprendizagem.
A zona de desenvolvimento proximal é o que se consegue fazer com ajuda.
Pavlov mostrou que cães podiam associar um som à comida.
Skinner estudou como consequências influenciam o comportamento.
Bandura mostrou que também aprendemos observando os outros.
Mary Ainsworth estudou os estilos de apego em bebês.
Harry Harlow mostrou que filhotes de macaco buscavam conforto, não só alimento.
Nise da Silveira usou a arte no cuidado em saúde mental no Brasil.
No Brasil, o Dia do Psicólogo é em 27 de agosto.
A memória de trabalho guarda pouca informação por pouco tempo.
O sono ajuda a consolidar memórias.
Estudar em dias espaçados costuma fixar mais do que estudar tudo de uma vez.
Tentar lembrar sem olhar é uma ótima forma de aprender.
Agrupar números em blocos facilita guardá-los.
Lembramos melhor do começo e do fim de uma lista.
Tendemos a lembrar de tarefas interrompidas, ideia ligada ao efeito Zeigarnik.
As lembranças são reconstruídas e podem mudar com o tempo.
O viés de confirmação nos faz notar mais o que combina com o que já pensamos.
O efeito halo faz uma qualidade influenciar o julgamento de outras.
A ancoragem faz o primeiro número ouvido pesar nas estimativas.
O efeito holofote nos faz achar que os outros reparam em nós mais do que reparam.
Na pareidolia, enxergamos rostos em tomadas, nuvens e objetos.
A atenção seletiva deixa passar coisas bem na nossa frente.
O efeito coquetel faz a gente notar o próprio nome numa conversa distante.
No efeito Stroop, é difícil dizer a cor da tinta quando a palavra nomeia outra cor.
A dissonância cognitiva é o desconforto entre ideias ou atos que não combinam.
Nos estudos de Asch, muitas pessoas cederam à opinião errada do grupo.
No efeito espectador, mais testemunhas podem reduzir a chance de cada uma ajudar.
Recompensas pequenas e próximas podem ajudar a começar uma tarefa.
Motivação intrínseca é fazer algo pelo prazer da própria atividade.
O estado de fluxo é uma concentração em que quase se esquece do tempo.
Dar nome a uma emoção pode ajudar a lidar com ela.
Empatia é tentar compreender o que o outro sente.
Introversão não é o mesmo que timidez.
A ideia de que usamos só 10% do cérebro é um mito.
Não existe divisão rígida entre pessoas de cérebro esquerdo e direito.
A neuroplasticidade é a capacidade do cérebro de se modificar.
O cérebro completa o ponto cego do olho sem a gente perceber.
Sonhos vívidos são comuns na fase REM do sono.
O déjà-vu é a sensação de já ter vivido um momento novo.
O efeito placebo pode mudar a forma como sentimos sintomas, como a dor.
Música pode despertar lembranças antigas.
O cheiro tem forte ligação com memórias e emoções.
Bocejos podem ser contagiosos.
`);
const natureza2=q(`
Tsunami é uma palavra japonesa que significa “onda de porto”.
A maioria dos tsunamis é causada por grandes terremotos no fundo do mar.
Deslizamentos, erupções e, raramente, meteoritos também podem gerar tsunamis.
Um tsunami é uma série de ondas, e a primeira pode não ser a maior.
Em mar aberto, um tsunami pode ter menos de um metro e passar quase despercebido.
Perto da costa, o tsunami desacelera e cresce em altura.
As ondas de um tsunami podem chegar com muitos minutos de intervalo.
Tsunami não é onda de maré: ele não é causado pela Lua.
O tsunami de 2004 no Oceano Índico atingiu vários países.
Em 2011, um grande terremoto provocou um tsunami no Japão.
Em 1958, na baía de Lituya, no Alasca, a água subiu mais de 500 metros na encosta.
Boias no oceano ajudam a detectar tsunamis e emitir alertas.
Se sentir um forte tremor no litoral, vá para um lugar alto sem esperar ver a onda.
O Pacífico é o oceano onde os tsunamis são mais frequentes.
Manguezais podem reduzir parte da força das ondas na costa.
O terremoto do Chile em 1960 é o mais forte já registrado por instrumentos.
O ponto dentro da Terra onde um terremoto começa se chama hipocentro.
O epicentro é o ponto da superfície acima do hipocentro.
Sismógrafos registram os tremores da Terra.
Depois de um grande terremoto, costumam ocorrer réplicas.
Vulcões podem lançar cinzas que viajam por milhares de quilômetros.
A erupção do Vesúvio em 79 soterrou Pompeia.
A erupção do Tambora, em 1815, esfriou o clima e marcou 1816 como ano sem verão.
A pedra-pomes é uma rocha vulcânica que pode flutuar.
Relâmpagos também podem surgir em nuvens de cinzas vulcânicas.
Um raio pode se ramificar em vários caminhos.
A maioria dos relâmpagos não chega ao solo.
Durante uma tempestade, não se abrigue debaixo de árvores.
Fulgurito é o vidro natural formado quando um raio atinge a areia.
O lago de Maracaibo, na Venezuela, é famoso pela enorme quantidade de relâmpagos.
Microexplosões são fortes correntes de ar que descem de uma tempestade.
Redemoinhos de poeira se formam em dias quentes e secos.
As nuvens mammatus parecem bolsas penduradas no céu.
Nuvens noctilucentes brilham no crepúsculo, muito alto na atmosfera.
O arco lunar é um arco-íris formado pela luz da Lua.
Parélios são manchas brilhantes que aparecem ao lado do Sol.
O raio verde é um breve brilho que pode surgir no pôr do sol.
O pôr do sol fica avermelhado porque a luz atravessa mais atmosfera.
Avalanches são grandes massas de neve que descem encostas.
Deslizamentos de terra ficam mais prováveis depois de muita chuva.
Uma enxurrada pode surgir de repente e arrastar carros.
A ressurgência traz águas frias e ricas em nutrientes à superfície, como em Cabo Frio.
Geadas cobrem superfícies de gelo em noites muito frias.
Chuva congelante cai líquida e congela ao tocar superfícies frias.
Ondas de calor são vários dias seguidos de temperaturas muito acima do normal.
Na aurora, o verde vem principalmente do oxigênio.
Ciclones tropicais ganham energia do calor das águas do mar.
A escala Saffir-Simpson classifica furacões pela força do vento.
A escala Fujita melhorada classifica tornados pelos estragos.
Correntes de retorno puxam banhistas para longe da praia; nade paralelo à areia para sair.
`);
const geo=q(`
O Brasil tem 26 estados e o Distrito Federal.
O Brasil faz fronteira com quase todos os países da América do Sul, menos Chile e Equador.
O Pico da Neblina é o ponto mais alto do Brasil.
O Pantanal é uma das maiores planícies alagáveis do mundo.
A Caatinga é um bioma exclusivamente brasileiro.
O Cerrado abriga nascentes de grandes bacias brasileiras.
Minas Gerais não tem litoral, mas é chamada de caixa-d’água do Brasil.
O rio São Francisco nasce na Serra da Canastra, em Minas.
Belo Horizonte foi planejada e inaugurada em 1897.
A Amazônia se espalha por vários países, não só pelo Brasil.
O rio Amazonas é o de maior volume de água do mundo.
O Pacífico é o maior e mais profundo oceano.
A Fossa das Marianas guarda o ponto mais profundo conhecido dos oceanos.
O Everest tem o pico mais alto acima do nível do mar.
A Antártida é o maior deserto do mundo, porque quase não chove nem neva lá.
O Saara é o maior deserto quente.
A Rússia é o maior país em área.
O Vaticano é o menor país do mundo.
O Lago Baikal, na Rússia, é o mais profundo do planeta.
A Groenlândia é a maior ilha do mundo.
Os Andes são a mais longa cordilheira em terra firme.
O Mar Morto é tão salgado que boiar nele é muito fácil.
A linha do Equador divide a Terra em hemisférios norte e sul.
A Indonésia é formada por milhares de ilhas.
Istambul se estende por dois continentes: Europa e Ásia.
A África tem mais de 50 países.
O Canadá tem o litoral mais extenso do mundo.
A Austrália é um país e ocupa a maior parte da Oceania.
O Nepal tem uma bandeira que não é retangular.
Mapas planos sempre distorcem alguma coisa do globo.`);
const cap="Argentina:Buenos Aires;Uruguai:Montevidéu;Paraguai:Assunção;Chile:Santiago;Peru:Lima;Equador:Quito;Colômbia:Bogotá;Venezuela:Caracas;Guiana:Georgetown;Suriname:Paramaribo;México:Cidade do México;Cuba:Havana;Haiti:Porto Príncipe;Jamaica:Kingston;República Dominicana:São Domingos;Guatemala:Cidade da Guatemala;Honduras:Tegucigalpa;El Salvador:San Salvador;Nicarágua:Manágua;Costa Rica:San José;Panamá:Cidade do Panamá;Canadá:Ottawa;Estados Unidos:Washington;Portugal:Lisboa;Espanha:Madri;França:Paris;Itália:Roma;Alemanha:Berlim;Reino Unido:Londres;Irlanda:Dublin".split(";").map(p=>p.split(":"));
const ini=q(`Hihi!
Psiu, vem cá:
Com carinho:
De coelhinha para você:
Ajeitei meu capuz pra dizer:
Entre um bolinho e outro:
Olhando pela janela, pensei:
Abraçando a almofada:
Num cantinho quentinho:
Bem baixinho:
Mexendo as orelhinhas:
Com um chazinho na mão:
Anotei num papel rosa:
Antes que eu esqueça:
Do fundo do coração:
Sorrindo daqui:
Pertinho de você:
Fazendo um laço:
Sentadinha no tapete:
Só passei pra dizer:`);
const fim=q(`gosto da sua companhia.
você não precisa fazer tudo hoje.
um passinho já conta.
que tal um gole de água?
pode ir no seu tempo.
descansar também é importante.
o que você quer aprender hoje?
me conta uma coisa boa, se quiser.
respira devagar comigo?
sua curiosidade é uma graça.
tudo bem pedir ajuda.
que tal alongar os ombros?
hoje pode ser um dia simples.
você pode recomeçar quando quiser.
já olhou o céu hoje?
seu cantinho está aqui.
ficar em silêncio também vale.
ouvir um som de chuva pode ser gostoso.
seja gentil com você.
obrigada por vir me ver.
vamos descobrir algo sobre o mundo?
guardei um abraço fofinho pra você.`);
const falas=ini.flatMap(a=>fim.map(b=>a+" "+(/:$/.test(a)?b:b[0].toUpperCase()+b.slice(1))));
Object.assign(PAPOS,{soc,nat,geo,animais,psic,natureza2});
PAPOS.papo.push(...falas);
const tudo=[...Object.values(PAPOS).flatMap((l,i)=>l===PAPOS.papo?[]:l),...cap.map(([p,c])=>`A capital de ${p} é ${c}.`)];
document.querySelector("#bi-curio").onclick=()=>reagir("feliz","💡 "+proxima("tudo2",tudo),"💡","pula");

})();

// Coelhinha mais falante: curiosidades novas, falas e respostas ao que é escrito.
(()=>{
const q=s=>s.trim().split("\n");
const novas=q(`Um dia em Vênus é mais longo que um ano de Vênus.
Saturno é menos denso que a água.
A luz do Sol leva cerca de 8 minutos para chegar à Terra.
A Lua se afasta da Terra cerca de 4 centímetros por ano.
Marte tem o Monte Olimpo, o maior vulcão conhecido do Sistema Solar.
Netuno foi previsto por cálculos antes de ser observado.
Lontras-marinhas às vezes dormem de patas dadas para não se separar.
Polvos têm três corações e sangue azul.
Coelhos pulam e giram no ar quando estão felizes.
Os dentes dos coelhos crescem a vida inteira.
Coelhos conseguem dormir de olhos abertos.
As abelhas dançam para contar onde há flores.
Vacas costumam ter companheiras preferidas.
Cavalos-marinhos machos carregam os filhotes.
Flamingos ficam rosados por causa dos pigmentos do que comem.
Pinguins-gentoo oferecem pedrinhas na hora de formar ninho.
Os corvos conseguem reconhecer rostos humanos.
Botanicamente, a banana é uma baga e o morango não.
Os pontinhos do morango são os verdadeiros frutos.
Girassóis jovens acompanham o Sol ao longo do dia.
O bambu está entre as plantas que crescem mais rápido.
O ipê costuma florir na estação seca, muitas vezes sem folhas.
A cerejeira é um símbolo da passagem do tempo no Japão.
O mel bem guardado pode durar muitíssimo tempo.
A baunilha vem de uma orquídea.
O chocolate é feito das sementes do cacau.
O chá verde e o chá preto vêm da mesma planta.
O pão de queijo leva polvilho, que vem da mandioca.
Belo Horizonte foi inaugurada em 1897, já planejada para ser capital.
A Pampulha, em BH, é Patrimônio Mundial da UNESCO.
Machado de Assis foi o primeiro presidente da Academia Brasileira de Letras.
Carolina Maria de Jesus escreveu Quarto de Despejo a partir de seus diários.
Frankenstein foi publicado quando Mary Shelley tinha 20 anos.
Agatha Christie trabalhou com remédios e venenos durante a guerra.
A escrita em braille usa combinações de até seis pontos.
Os primeiros filmes de cinema não tinham som gravado.
No anime, muitas cenas repetem desenhos para dar ritmo e poupar trabalho.
Mangá japonês costuma ser lido da direita para a esquerda.
My Melody é uma personagem da Sanrio, criada nos anos 1970.
A Kuromi ficou conhecida como a rival travessa da My Melody.
O cérebro continua ativo durante o sono e ajuda a fixar memórias.
Cheiros podem despertar lembranças muito vívidas.
Dar nome a um sentimento pode ajudar a lidar com ele.
Pausas curtas ajudam a manter a atenção.
Explicar algo com suas palavras ajuda a aprender.
Revisar em dias espaçados costuma funcionar melhor que estudar tudo de uma vez.
O cheiro de chuva na terra tem nome: petricor.
Um arco-íris completo é um círculo; do chão vemos só parte.
Cada floco de neve costuma ter seis lados.
O oceano guarda a maior parte da água da Terra.`);
const ini=q(`Oi, oi!
Psiu!
Com um lacinho:
Ajeitando o capuz:
Do meu cantinho:
Bem quietinha:
Com carinho:
Entre uma mordida de bolo e outra:
Pulando até aqui:
Segurando uma florzinha:
Na minha almofada:
Olhando as nuvens:
Fazendo um chá:
Balançando as orelhas:
Com voz baixinha:
Abrindo meu diário:
Dobrando um bilhetinho:
Perto da janela:
Sorrindo:
Antes de cochilar:
Arrumando a estante:
Regando as plantinhas:
Com um morango na pata:
Só um recadinho:
De mansinho:
Sem pressa:
Debaixo da cobertinha:
Colando um adesivo:
Amarrando uma fita:
Do tapete:
Toda rosinha:
Guardando um segredo bom:
Acenando:`);
const fim=q(`gostei de te ver.
pode ficar em silêncio comigo.
uma coisa de cada vez.
já bebeu água?
seu ritmo é o seu ritmo.
o que te deixou curiosa hoje?
quer me contar algo bom?
pequeno também conta.
você pode descansar.
que tal soltar os ombros?
não precisa responder agora.
escolhe a tarefa mais levinha.
um som de chuva cairia bem?
pode pedir um tempo.
o barulho está incomodando? dá para diminuir.
já comeu alguma coisa?
quer plantar uma árvore comigo?
tudo bem mudar de plano.
a luz está confortável para você?
seu interesse favorito é bem-vindo aqui.
não precisa ser perfeito.
escrever ajuda a organizar as ideias.
dá para dividir em passinhos.
respira no seu tempo.
descansar não precisa ser merecido.
seu cantinho te espera.
que livro ou anime anda te fazendo companhia?
pode dizer não com gentileza.
uma pausa também é um plano.
roupa confortável faz diferença.
hoje dá para ir devagarinho.
sou toda orelhas.`);
PAPOS.papo.push(...ini.flatMap(a=>fim.map(b=>a+" "+(/:$/.test(a)?b:b[0].toUpperCase()+b.slice(1)))));

const TEMAS=[
 ["sobrecarga","sobrecarreg|sobrecarga|barulh|crise|muita gente|shutdown|meltdown",["Parece muita coisa de uma vez. Menos luz e menos som podem ajudar.","Não precisa conversar agora. O botão do coração no topo abre sua pausa."]],
 ["social","vergonha|ligacao|telefonar|apresentacao|falar com|pessoas|festa",["Situações com gente podem cansar muito. Vale planejar uma saída tranquila.","Se ajudar, escreva antes o que quer dizer. Mensagem também vale."]],
 ["ansiedade","ansios|ansiedade|nervos|preocupad|medo",["Vamos olhar só o próximo passinho?","Quer soltar o ar devagar comigo? Só se for confortável."]],
 ["tristeza","triste|chorei|chorar|sozinha|saudade",["Sinto muito que esteja pesado. Pode escrever no seu tempo.","Se quiser companhia, dá para mandar um recadinho a alguém de confiança."]],
 ["cansaco","cansad|exaust|sono|dormi mal",["Seu corpo está pedindo calma. O que pode ficar para depois?","Hoje o essencial já é bastante."]],
 ["raiva","raiva|irritad|injust",["Isso irritou mesmo. Uma pausa antes de responder pode ajudar."]],
 ["estudo","estud|prova|faculdade|escola|aula|trabalho",["Que tal um bloco de 5 minutinhos no ipê?","Comece pela parte mais fácil. Ela abre caminho."]],
 ["conquista","consegui|terminei|passei|venci|orgulh",["Você conseguiu! Vale guardar nas suas conquistas. 🏆","Que notícia boa! Estou batendo palminhas."]],
 ["alegria","feliz|amei|ameii|alegr|animad",["Que gostoso ler isso! 🎀","Quer guardar isso como coisinha boa?"]],
 ["historias","livro|li |anime|manga|serie|filme",["Quero saber: qual personagem você mais gostou?","Coloca na estante para a gente lembrar onde parou."]],
 ["comida","comi|bolo|cafe|almoc|jantar",["Hum! Espero que tenha sido gostoso.","Comidinha favorita deixa o dia mais macio."]]];
const limpa=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const RISCO=/suicid|me matar|quero morrer|queria morrer|me cortar|me machucar|tirar (a )?minha (propria )?vida|nao (aguento|quero) mais viver|sumir do mundo/;
function ler(texto){
  const t=limpa(texto);
  if(RISCO.test(t))return {risco:true};
  const tema=TEMAS.find(([n,r])=>{const m=t.match(new RegExp("\\b("+r+")"));return m&&!(/alegria|conquista/.test(n)&&/\b(nao|nunca|nem)\b[^.!?]{0,15}$/.test(t.slice(0,m.index)))});
  return tema?{fala:proxima("tema"+tema[0],tema[2])}:null;
}
function apoio(){
  const c=S.info?.contato;
  document.querySelector("#aviso-txt").textContent="Sinto muito que esteja tão difícil. Você merece ajuda de uma pessoa agora.\nCVV: ligue 188 ou use o chat em cvv.org.br. Em perigo imediato, ligue 192 (SAMU)."+(c?"\nSeu contato de confiança: "+c:"")+"\nSe falar for difícil, mande a alguém: “Não estou bem, fica comigo?”";
  document.querySelector("#aviso").hidden=false;scrollTo(0,0);
}

const card=document.querySelector("#bicho");if(!card)return;
const area=document.createElement("div");
area.innerHTML=`<form style="margin-top:10px"><input class="grow" type="text" placeholder="Me conta alguma coisa…" aria-label="Contar para a coelhinha"><button class="btn">Contar</button></form><label class="soft"><input type="checkbox"> Reagir ao meu diário e notas</label>`;
card.append(area);
const form=area.querySelector("form"),campo=form.querySelector("input"),chk=area.querySelector("[type=checkbox]");
const diz=f=>reagir("feliz",f,"💗","pula");
form.onsubmit=e=>{e.preventDefault();if(!campo.value.trim())return;const r=ler(campo.value);campo.value="";
  if(r?.risco){diz("Estou levando a sério. Veja o recado no topo.");apoio()}else diz(r?.fala||proxima("ouvi",["Estou ouvindo. Quer contar mais?","Obrigada por me contar.","Entendi. Posso ficar aqui com você."]))};
const liga=()=>pronto&&S.coelhaLe!==false;
chk.checked=true;setTimeout(()=>{chk.checked=S.coelhaLe!==false},1500);
chk.onchange=()=>{if(!pronto)return;S.coelhaLe=chk.checked;pendente="";salvar()};
// O que vem do diário não é copiado nem guardado: fica só o tema, até voltar ao Início.
let pendente="";
document.addEventListener("change",e=>{
  if(!e.target.matches('#ed-texto,[data-i="notas"],#hum-obs')||!liga())return;
  const r=ler(e.target.value);if(r?.risco)apoio();else if(r)pendente=r.fala;
});
document.addEventListener("click",e=>{if(pendente&&e.target.closest('[data-go="hoje"]')){diz(pendente);pendente=""}});

const antes=document.querySelector("#bi-curio").onclick;let vez=0;
document.querySelector("#bi-curio").onclick=e=>{vez++%2?antes(e):reagir("feliz","💡 "+proxima("novas",novas),"💡","pula")};
})();
