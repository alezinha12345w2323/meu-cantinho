(()=>{
const q=s=>s.trim().split("\n");
const ini=q(`Oi, florzinha!
Pulei aqui rapidinho!
Meu laço até balançou.
Olha eu de novo, hihi.
Separei um morango pra gente.
Que hora boa pra um carinho.
Estava regando minhas flores.
Ajeitei o cobertor.
Fiz um desenho de nuvem.
Acabei de arrumar o quartinho.
Senti cheirinho de bolo.
Minhas orelhinhas levantaram!
Guardei um adesivo brilhante.
Vi uma borboleta na janela.
Coloquei uma música calminha.
Preparei um chá de faz de conta.
Dei um pulinho de alegria.
Abri um livrinho cor-de-rosa.
Prendi uma florzinha na orelha.
Contei três nuvens fofas.`);
const fim=q(`Gosto de ter você por aqui.
Seu ritmo também é um bom ritmo.
Lembre de beber água.
Um passo pequeno já vale.
Descansar não é perder tempo.
Você pode ir com calma.
Respire fundo comigo.
Tomara que seu dia tenha uma surpresa boa.
Se cansar, faça uma pausa.
Você merece gentileza, inclusive a sua.
Que tal abrir a janela um pouquinho?
Estique os braços, bem devagar.
Aprender um pouquinho por dia é lindo.
Errar faz parte de aprender.
Hoje não precisa ser perfeito.
Um lanchinho pode cair bem.
Estou torcendo por você.
Olhe o céu quando puder.
Sorrir de bobeira também é gostoso.
Seu cantinho fica melhor com você.`);
PAPOS.papo.push(...ini.flatMap(a=>fim.map(b=>a+" "+b)));
PAPOS.sociedade2=q(`O carnaval mistura festa, economia, identidade e organização comunitária.
Mutirão é quando várias pessoas se juntam para fazer um trabalho que ajuda alguém.
Fofoca também é estudada: ela circula informações e reforça regras do grupo.
A moda pode mostrar pertencimento a um grupo e também o desejo de se diferenciar.
A fila é uma regra social que organiza a espera sem precisar de muitas palavras.
Os sotaques carregam história, migração e identidade.
As gírias mudam depressa e ajudam grupos a se reconhecerem.
O aperto de mão não significa o mesmo em todas as culturas.
O conceito de infância mudou bastante ao longo da história.
Os quilombos foram e são espaços de resistência e vida coletiva.
O Brasil tem centenas de povos indígenas.
Além do português, muitas línguas indígenas são faladas no Brasil.
A Libras é reconhecida por lei no Brasil desde 2002.
A Lei Maria da Penha é de 2006.
O Estatuto da Criança e do Adolescente é de 1990.
A CLT, das leis trabalhistas, é de 1943.
O samba de roda do Recôncavo Baiano é patrimônio reconhecido pela Unesco.
Feiras livres são lugares de comércio e também de encontro.
Demografia estuda nascimentos, mortes, migrações e o tamanho das populações.
Êxodo rural é a saída de muitas pessoas do campo para as cidades.`);
PAPOS.mares=q(`O nível do mar pode baixar bastante antes da chegada de um tsunami.
A velocidade de um tsunami depende principalmente da profundidade da água.
Águas fundas permitem que o tsunami viaje mais depressa.
O tsunami de 2004 começou com um terremoto perto de Sumatra.
O Japão constrói muros costeiros e treina a população contra tsunamis.
Zonas de subducção são onde uma placa mergulha sob outra.
Em 1883, a erupção do Krakatoa gerou grandes tsunamis.
Em 2022, a erupção de Hunga Tonga gerou ondas sentidas em vários oceanos.
Ondas comuns são formadas principalmente pelo vento.
O som viaja mais rápido na água do que no ar.
A maior parte da água da Terra é salgada.
A Corrente do Golfo leva águas quentes pelo Atlântico.
O mar absorve grande parte do calor extra do planeta.
Atóis são anéis de recifes em volta de uma lagoa.
A Grande Barreira de Coral fica na Austrália.
Fontes hidrotermais soltam água quente no fundo do oceano.
Há seres que vivem perto dessas fontes sem depender da luz do Sol.
O gelo marinho se forma da própria água do mar congelada.
Estuários são onde rios se encontram com o mar.
A zona do oceano sem luz solar é imensa.`);
PAPOS.mente2=q(`Fazer uma lista tira da cabeça o esforço de lembrar tudo.
Dividir uma tarefa grande em partes facilita o começo.
Ensinar algo a alguém ajuda a perceber o que ainda não entendemos.
Intercalar tipos de exercício pode melhorar o aprendizado.
Fazer várias coisas ao mesmo tempo costuma aumentar os erros.
O efeito Dunning-Kruger fala de erros ao avaliar a própria habilidade.
O efeito Barnum faz descrições vagas parecerem feitas para nós.
Tendemos a gostar mais do que vemos repetidas vezes.
Valorizamos mais uma coisa quando ela já é nossa.
A forma de fazer uma pergunta pode mudar a resposta.`);
window.MAIS_ADV=q(`Qual é a capital da Austrália?|Camberra|Sydney|Melbourne
Qual é a capital do Canadá?|Ottawa|Toronto|Vancouver
Qual é a capital do Peru?|Lima|Cusco|Quito
Qual é a capital do Japão?|Tóquio|Quioto|Osaka
Qual é a capital da Turquia?|Ancara|Istambul|Atenas
Qual é a capital do Marrocos?|Rabat|Casablanca|Cairo
Qual é o maior oceano?|Pacífico|Atlântico|Índico
Qual é o maior país em área?|Rússia|Canadá|China
Qual é a maior ilha do mundo?|Groenlândia|Madagascar|Islândia
Onde fica o Lago Baikal?|Rússia|Canadá|Chile
Qual bioma é só brasileiro?|Caatinga|Cerrado|Amazônia
Onde nasce o rio São Francisco?|Minas Gerais|Bahia|Goiás
Quantos estados tem o Brasil?|26|24|29
Qual o pico mais alto do Brasil?|Pico da Neblina|Pico da Bandeira|Monte Roraima
Que país o Brasil não faz fronteira?|Chile|Peru|Guiana
O que mais causa tsunamis?|Terremotos no mar|A Lua|O vento
Tsunami é palavra de que língua?|Japonês|Chinês|Havaiano
Perto da costa, o tsunami...|Fica mais alto|Some|Fica mais rápido
Se o mar recuar de repente, o que fazer?|Ir para um lugar alto|Catar conchas|Filmar na praia
O ponto onde o terremoto começa é o...|Hipocentro|Epicentro|Magma
O que registra tremores?|Sismógrafo|Barômetro|Termômetro
O que mede a pressão do ar?|Barômetro|Anemômetro|Sismógrafo
O que mede a velocidade do vento?|Anemômetro|Pluviômetro|Barômetro
O que mede a chuva?|Pluviômetro|Higrômetro|Altímetro
Rocha derretida fora do vulcão é...|Lava|Magma|Basalto
Nuvem das tempestades:|Cumulonimbus|Cirrus|Stratus
Quem chega primeiro até nós?|O relâmpago|O trovão|Chegam juntos
O que causa as estações?|Inclinação da Terra|Distância da Lua|Os ventos
Num eclipse solar, o que fica no meio?|A Lua|A Terra|Marte
Em que ciclone os ventos giram no sentido horário?|No hemisfério sul|No hemisfério norte|No Polo Norte
El Niño aquece qual oceano?|Pacífico|Atlântico|Índico
O olho do furacão costuma ser...|Calmo|O mais ventoso|Congelado
Quem escreveu O Capital?|Marx|Weber|Comte
Quem estudou o fato social?|Durkheim|Freud|Pavlov
Três tipos de dominação são de...|Weber|Marx|Bauman
Modernidade líquida é de...|Bauman|Foucault|Piaget
Capital cultural é ideia de...|Bourdieu|Skinner|Jung
Quem escreveu Casa-Grande & Senzala?|Gilberto Freyre|Darcy Ribeiro|Florestan Fernandes
Quem escreveu O povo brasileiro?|Darcy Ribeiro|Gilberto Freyre|Jorge Amado
Julgar outra cultura pela própria é...|Etnocentrismo|Relativismo|Socialização
Aprender as regras do grupo é...|Socialização|Alienação|Anomia
Voto feminino no Brasil:|1932|1888|1988
Ano da Lei Áurea:|1888|1822|1889
Constituição atual do Brasil:|1988|1964|1945
Quem criou a psicanálise?|Freud|Wundt|Skinner
Quem ficou famoso pelos cães e o sino?|Pavlov|Piaget|Bandura
Quem estudou o desenvolvimento infantil em estágios?|Piaget|Pavlov|Asch
Quem usou a arte no cuidado mental no Brasil?|Nise da Silveira|Lélia Gonzalez|Bertha Lutz
Ver rostos em objetos é...|Pareidolia|Déjà-vu|Placebo
Fase do sono com sonhos vívidos:|REM|N1|Cochilo
Usamos só 10% do cérebro?|Não, é mito|Sim|Só dormindo
Maior animal do planeta:|Baleia-azul|Elefante|Tubarão-baleia
Maior peixe:|Tubarão-baleia|Tubarão-branco|Pirarucu
Maior roedor:|Capivara|Castor|Paca
Maior felino das Américas:|Onça-pintada|Puma|Leão
Ave-símbolo do Brasil:|Sabiá-laranjeira|Tucano|Arara
Quem carrega os filhotes no cavalo-marinho?|O macho|A fêmea|Ninguém
O que o panda mais come?|Bambu|Peixe|Frutas
Qual mamífero põe ovos?|Ornitorrinco|Canguru|Morcego
Quantas vértebras no pescoço da girafa?|7|20|12
O que o camelo guarda na corcova?|Gordura|Água|Ar
Qual animal faz cocô em cubo?|Vombate|Coala|Coelho
Que animal regenera patas?|Axolote|Sapo|Jabuti
Coral é...|Animal|Planta|Pedra
Onde a borboleta sente sabores?|Nas patas|Nas asas|Nos olhos
Quem pica: mosquito macho ou fêmea?|Fêmea|Macho|Os dois igualmente`);
})();
